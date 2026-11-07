import { $ } from '../utils/dom.js';
import { scrollToBottom } from '../utils/helpers.js';
import { initial, formatTime } from '../utils/helpers.js';
import { t, getLang } from '../modules/i18n.js';
import {
  createMessageItem,
  createTypingIndicator
} from './messageItem.js';
import { createStoryCard } from './storyCard.js';
import { openTipsModal } from './tipsModal.js';
import { parseMarkdown } from '../utils/markdown.js';
import { highlightCodeBlocks } from '../utils/messageFormat.js';

export function renderChatWindow(store) {
  const el = $('.o-chat');
  if (!el) return;

  const messages = store.get('messages') || [];
  const tr = t();

  el.innerHTML = `
    <div class="c-chat">
      <div class="c-chat__messages" id="messages-list">
        ${messages.length === 0 ? renderEmpty(tr) : ''}
      </div>
    </div>
  `;

  const list = $('#messages-list');

  if (messages.length > 0) {
    const userInit = initial((store.get('user') || {}).username);
    messages.forEach(msg => list.appendChild(createMessageItem(msg, userInit)));
    scrollToBottom(list);
  } else {
    list.insertBefore(createStoryCard(getLang()), list.firstChild);
    // Listener del enlace de tips
    document.getElementById('usage-tips-link')?.addEventListener('click', (e) => {
      e.preventDefault();
      openTipsModal();
    });
  }

}

export function appendMessage(msg, store) {
  const list = $('#messages-list');
  if (!list) return;
  list.querySelector('.c-chat__empty')?.remove();
  const card = list.querySelector('.c-story-card');
  if (card) { card.style.opacity = '0'; setTimeout(() => card.remove(), 200); }
  const userInit = initial((store.get('user') || {}).username);
  list.appendChild(createMessageItem(msg, userInit));
  scrollToBottom(list);
}

/* ══════════════════════════════════════════════════════════
   STREAMING — estado LOCAL, retorna ref al elemento
   El llamador (chatPage) guarda la referencia y la pasa
   a appendStreamChunk / finalizeStream / cancelStream.
   Sin variables globales → sin conflicto entre mensajes.
   ══════════════════════════════════════════════════════════ */

/**
 * Crea la burbuja de streaming.
 * Retorna { bubbleEl } — la ref que chatPage necesita pasar a las otras funciones.
 */
export function createStreamBubble() {
  const list = $('#messages-list');
  if (!list) return null;

  list.querySelector('.c-chat__empty')?.remove();
  list.querySelector('.c-story-card')?.remove();

  // Wrapper del mensaje
  const wrap = document.createElement('div');
  wrap.className = 'c-message c-message--assistant';

  // Avatar
  const avatar = document.createElement('div');
  avatar.className = 'c-message__avatar';
  avatar.innerHTML = `<img src="assets/icons/guyunusa.ico" alt="Guyunusa"
    style="width:22px;height:22px;border-radius:50%;object-fit:contain;"/>`;

  // Body
  const body = document.createElement('div');
  body.className = 'c-message__body';

  // Burbuja con cursor
  const bubble = document.createElement('div');
  bubble.className = 'c-message__bubble';
  bubble.innerHTML = '<span class="c-stream-cursor"></span>';

  body.appendChild(bubble);
  wrap.appendChild(avatar);
  wrap.appendChild(body);
  list.appendChild(wrap);
  scrollToBottom(list);

  return { bubbleEl: bubble, bodyEl: body };
}

/** Agrega texto al stream. buffer debe guardarse en chatPage. */
export function appendStreamChunk(ref, text, buffer) {
  if (!ref?.bubbleEl) return buffer + text;
  const newBuf = buffer + text;
  try {
    ref.bubbleEl.innerHTML = parseMarkdown(newBuf) + '<span class="c-stream-cursor"></span>';
  } catch {
    ref.bubbleEl.textContent = newBuf;
  }
  scrollToBottom($('#messages-list'));
  return newBuf;
}

/** Finaliza el stream — cierra markdown abierto, quita cursor, agrega meta. */
export function finalizeStream(ref, buffer) {
  if (!ref?.bubbleEl) return;
  try {
    const cleaned = closeOpenMarkdown(buffer);
    ref.bubbleEl.innerHTML = parseMarkdown(cleaned);
  } catch {
    ref.bubbleEl.innerHTML = parseMarkdown(buffer);
  }
  highlightCodeBlocks(ref.bubbleEl);

  if (ref.bodyEl) {
    const meta = document.createElement('div');
    meta.className = 'c-message__meta';

    const timeEl = document.createElement('span');
    timeEl.className = 'c-message__time';
    timeEl.textContent = formatTime(new Date().toISOString());

    const copyBtn = document.createElement('button');
    copyBtn.className = 'c-message__copy';
    copyBtn.title = 'Copiar respuesta';
    copyBtn.setAttribute('aria-label', 'Copiar');
    copyBtn.innerHTML = iconCopy();

    const captured = buffer;
    copyBtn.addEventListener('click', () => doCopy(copyBtn, captured));

    meta.appendChild(timeEl);
    meta.appendChild(copyBtn);

    // Botones de descarga contextuales según el contenido del bloque de código
    const downloadBtns = buildDownloadButtons(ref.bubbleEl, captured);
    downloadBtns.forEach(btn => meta.appendChild(btn));

    ref.bodyEl.appendChild(meta);
  }
}

/**
 * Detecta si hay bloques de código en la burbuja y genera botones de descarga
 * con el formato adecuado: Excel (.xlsx real via SheetJS), CSV, TXT, MD.
 * @param {HTMLElement} bubbleEl
 * @param {string} rawText — texto plano de la respuesta (para detección y MD)
 * @returns {HTMLButtonElement[]}
 */
export function buildDownloadButtons(bubbleEl, rawText) {
  const codeEl = bubbleEl?.querySelector('pre code');
  if (!codeEl) return [];

  const codeText = codeEl.textContent || '';
  const formats = detectDownloadFormats(rawText, codeText);
  return formats.map(({ label, icon, filename, action }) => {
    const btn = document.createElement('button');
    btn.className = 'c-message__download-btn';
    btn.title = `Descargar ${filename}`;
    btn.setAttribute('aria-label', `Descargar ${label}`);
    btn.innerHTML = `${icon}<span class="c-message__download-label">${label}</span>`;
    btn.addEventListener('click', () => action());
    return btn;
  });
}

/**
 * Parsea CSV respetando campos entre comillas con comas internas.
 * @param {string} text
 * @returns {string[][]}
 */
function parseCsv(text) {
  const rows = [];
  const lines = text.trim().split(/\r?\n/);
  for (const line of lines) {
    if (!line.trim()) continue;
    const cols = [];
    let cur = '';
    let inQuote = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuote && line[i + 1] === '"') { cur += '"'; i++; }
        else inQuote = !inQuote;
      } else if (ch === ',' && !inQuote) {
        cols.push(cur.trim()); cur = '';
      } else {
        cur += ch;
      }
    }
    cols.push(cur.trim());
    rows.push(cols);
  }
  return rows;
}

/**
 * Genera y descarga un .xlsx real usando SheetJS (window.XLSX).
 * Si SheetJS no cargó, hace fallback a CSV con BOM.
 */
function downloadXlsx(csvText, filename) {
  const rows = parseCsv(csvText);
  if (!rows.length) return;

  // Intentar con SheetJS (cargado desde CDN en index.html)
  if (window.XLSX) {
    try {
      const ws = window.XLSX.utils.aoa_to_sheet(rows);

      // Auto-ancho de columnas: calcular el máximo de chars por columna
      const colWidths = rows[0].map((_, ci) =>
        Math.min(40, Math.max(10, ...rows.map(r => (r[ci] || '').length + 2)))
      );
      ws['!cols'] = colWidths.map(w => ({ wch: w }));

      // Estilo de cabecera — negrita en la primera fila (solo xlsx)
      const range = window.XLSX.utils.decode_range(ws['!ref']);
      for (let c = range.s.c; c <= range.e.c; c++) {
        const cell = ws[window.XLSX.utils.encode_cell({ r: 0, c })];
        if (cell) {
          cell.s = { font: { bold: true }, fill: { fgColor: { rgb: 'D9E1F2' } } };
        }
      }

      const wb = window.XLSX.utils.book_new();
      window.XLSX.utils.book_append_sheet(wb, ws, 'Datos');
      window.XLSX.writeFile(wb, filename);
      return;
    } catch (e) {
      console.warn('[xlsx] SheetJS error, fallback a CSV:', e);
    }
  }

  // Fallback: CSV con BOM si SheetJS no está disponible
  downloadTextFile('﻿' + csvText, filename.replace('.xlsx', '.csv'), 'text/csv;charset=utf-8');
}

function downloadTextFile(content, filename, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Decide qué formatos ofrecer según el contenido del bloque de código.
 */
function detectDownloadFormats(rawText, codeText) {
  const formats = [];
  const lines = codeText.trim().split('\n').filter(l => l.trim());

  // ¿Es tabla CSV? — mayoría de líneas con igual cantidad de comas (≥1)
  const isCsv = (() => {
    if (lines.length < 2) return false;
    const counts = lines.map(l => (l.match(/,/g) || []).length);
    if (Math.max(...counts) === 0) return false;
    const ref = counts[0];
    return counts.filter(c => c === ref).length / counts.length >= 0.6;
  })();

  // ¿Es Markdown? — líneas con #, **, listas, etc.
  const isMd = /^#{1,6}\s|^\*\*|\*\*.*\*\*|^[-*]\s/m.test(rawText);

  if (isCsv) {
    // Excel (.xlsx) — principal para tablas
    formats.push({
      label: 'Excel',
      icon: iconXlsx(),
      filename: 'datos.xlsx',
      action: () => downloadXlsx(codeText, 'datos.xlsx'),
    });
    // CSV como alternativa
    formats.push({
      label: 'CSV',
      icon: iconCsv(),
      filename: 'datos.csv',
      action: () => downloadTextFile('﻿' + codeText, 'datos.csv', 'text/csv;charset=utf-8'),
    });
  } else if (isMd) {
    formats.push({
      label: 'Markdown',
      icon: iconMd(),
      filename: 'respuesta.md',
      action: () => downloadTextFile(rawText, 'respuesta.md'),
    });
  }

  // TXT del bloque de código — siempre disponible
  formats.push({
    label: 'TXT',
    icon: iconTxt(),
    filename: 'datos.txt',
    action: () => downloadTextFile(codeText, 'datos.txt'),
  });

  return formats;
}

function iconXlsx() {
  return `<svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
    <path d="M14 4.5V14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h5.5zm-3 0A1.5 1.5 0 0 1 9.5 3V1L14 5.5zM5.084 11.7L6.692 9.15 5.219 6.9h1.21L7.28 8.337 8.139 6.9h1.17L7.835 9.15l1.618 2.55H8.219L7.288 9.973l-.95 1.727z"/>
  </svg>`;
}
function iconCsv() {
  return `<svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
    <path d="M14 4.5V14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h5.5zm-3 0A1.5 1.5 0 0 1 9.5 3V1L14 5.5zM4.535 11.698c.216.223.496.387.782.457l-.189.646a2.3 2.3 0 0 1-1.028-.62c-.42-.448-.64-1.065-.625-1.728.015-.665.247-1.303.68-1.724a2.17 2.17 0 0 1 1.52-.586c.66 0 1.137.173 1.467.473l-.345.593a1.47 1.47 0 0 0-.985-.34c-.38 0-.713.133-.943.37-.23.236-.358.587-.37.985-.01.397.1.754.332.991z"/>
  </svg>`;
}
function iconMd() {
  return `<svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
    <path d="M14 4.5V14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h5.5zm-3 0A1.5 1.5 0 0 1 9.5 3V1L14 5.5zM4.5 11h1V8l1.5 1.5L8.5 8v3h1V7h-1l-1.5 1.5L5.5 7h-1z"/>
  </svg>`;
}
function iconTxt() {
  return `<svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
    <path d="M14 4.5V14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h5.5zm-3 0A1.5 1.5 0 0 1 9.5 3V1L14 5.5zM5 11.5V13h1v-1.5h1V11H4v.5zM8 11v2h1v-2h1v-.5H7V11zM10.5 13H11v-2h1v-.5h-2.5V11h1z"/>
  </svg>`;
}

/** Cancela el stream mostrando el error en la burbuja. */
export function cancelStream(ref, errorMsg) {
  if (!ref?.bubbleEl) return;
  ref.bubbleEl.innerHTML = `<span style="color:var(--color-error,#c0392b)">⚠ ${escHTML(errorMsg || 'Error al recibir la respuesta')}</span>`;
}

/* ── Typing indicator ── */
export function showTyping() {
  const list = $('#messages-list');
  if (!list || document.getElementById('typing-indicator')) return;
  list.appendChild(createTypingIndicator());
  scrollToBottom(list);
}
export function hideTyping() { document.getElementById('typing-indicator')?.remove(); }

/* ── helpers internos ── */
async function doCopy(btn, text) {
  try { await navigator.clipboard.writeText(text); }
  catch {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(ta); ta.select();
    document.execCommand('copy'); ta.remove();
  }
  btn.innerHTML = iconCopied();
  btn.style.color = 'var(--color-mate)';
  setTimeout(() => { btn.innerHTML = iconCopy(); btn.style.color = ''; }, 2000);
}

function iconCopy() {
  return `<svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor">
    <path d="M4 1.5H3a2 2 0 0 0-2 2V14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3.5a2 2 0 0 0-2-2h-1v1h1a1 1 0 0 1 1 1V14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1h1z"/>
    <path d="M9.5 1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5zm-3-1A1.5 1.5 0 0 0 5 1.5v1A1.5 1.5 0 0 0 6.5 4h3A1.5 1.5 0 0 0 11 2.5v-1A1.5 1.5 0 0 0 9.5 0z"/>
  </svg>`;
}
function iconCopied() {
  return `<svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor">
    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0"/>
  </svg>`;
}
function renderEmpty(tr) {
  return `<div class="c-chat__empty">
    <div class="c-chat__empty-icon">
      <img src="assets/images/guyunusa.png" alt="Guyunusa"
           style="width:80px;height:80px;border-radius:50%;object-fit:cover;opacity:.75;"/>
    </div>
    <div class="c-chat__empty-title">${tr?.chat?.emptyTitle || '¡Hola! Soy Guyunusa'}</div>
    <p class="c-chat__empty-sub">${tr?.chat?.emptySub || ''}</p>
    <a href="#" id="usage-tips-link" class="c-chat__tips-link">
      💡 Tips para aprovechar Guyunusa al máximo
    </a>
  </div>`;
}
function escHTML(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/**
 * closeOpenMarkdown — Cierra estructuras markdown que quedaron abiertas
 * cuando el stream se cortó (timeout, stop, error).
 * Solo se aplica en finalizeStream, no durante el streaming.
 */
function closeOpenMarkdown(text) {
  let result = text;

  // Bloques de código (```) — contar y cerrar si impar
  const codeBlocks = (result.match(/```/g) || []).length;
  if (codeBlocks % 2 !== 0) result += '\n```';

  // Negritas (**) — contar y cerrar si impar
  const bold = (result.match(/\*\*/g) || []).length;
  if (bold % 2 !== 0) result += '**';

  return result;
}
