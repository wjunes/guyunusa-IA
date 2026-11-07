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
 * con el formato adecuado (CSV, MD, TXT).
 * @param {HTMLElement} bubbleEl
 * @param {string} rawText — texto plano de la respuesta (para extracción)
 * @returns {HTMLButtonElement[]}
 */
export function buildDownloadButtons(bubbleEl, rawText) {
  const codeEl = bubbleEl?.querySelector('pre code');
  if (!codeEl) return [];

  const codeText = codeEl.textContent || '';
  const formats = detectDownloadFormats(rawText, codeText);
  return formats.map(({ label, icon, filename, content }) => {
    const btn = document.createElement('button');
    btn.className = 'c-message__download-btn';
    btn.title = `Descargar ${filename}`;
    btn.setAttribute('aria-label', `Descargar ${label}`);
    btn.innerHTML = `${icon}<span class="c-message__download-label">${label}</span>`;
    btn.addEventListener('click', () => downloadFile(content, filename));
    return btn;
  });
}

/**
 * Decide qué formatos ofrecer según el contenido del bloque de código.
 * Siempre ofrece TXT. Agrega CSV si parece una tabla CSV. Agrega MD si hay markdown.
 */
function detectDownloadFormats(rawText, codeText) {
  const formats = [];
  const linesAll = codeText.trim().split('\n');

  // ¿Es CSV? — si la mayoría de las líneas tienen comas y tienen igual cantidad de columnas
  const isCsv = (() => {
    if (linesAll.length < 2) return false;
    const counts = linesAll.map(l => (l.match(/,/g) || []).length);
    const maxCount = Math.max(...counts);
    if (maxCount === 0) return false;
    // Al menos 60% de las líneas tienen la misma cantidad de comas que la primera
    const consistent = counts.filter(c => c === counts[0]).length / counts.length;
    return consistent >= 0.6;
  })();

  // ¿Tiene markdown? — si el rawText tiene #, **, *, -, ```
  const isMd = /^#{1,6}\s|^\*\*|^\* |\*\*.*\*\*|^- /m.test(rawText);

  if (isCsv) {
    formats.push({
      label: 'CSV',
      icon: iconCsv(),
      filename: 'datos.csv',
      content: { text: codeText, type: 'csv' },
    });
  }

  if (isMd && !isCsv) {
    formats.push({
      label: 'Markdown',
      icon: iconMd(),
      filename: 'respuesta.md',
      content: { text: rawText, type: 'md' },
    });
  }

  // Siempre TXT del bloque de código
  formats.push({
    label: 'TXT',
    icon: iconTxt(),
    filename: 'datos.txt',
    content: { text: codeText, type: 'txt' },
  });

  return formats;
}

function downloadFile({ text, type }, filename) {
  const isCsv = type === 'csv';
  const mime = isCsv ? 'text/csv;charset=utf-8' : 'text/plain;charset=utf-8';
  const bom = isCsv ? '﻿' : ''; // BOM para Excel UTF-8 con tildes y ñ
  const blob = new Blob([bom + text], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function iconCsv() {
  return `<svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
    <path d="M14 4.5V14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h5.5zm-3 0A1.5 1.5 0 0 1 9.5 3V1L14 5.5zM8.5 9.5a.5.5 0 0 0-1 0v1.5H6a.5.5 0 0 0 0 1h1.5V13.5a.5.5 0 0 0 1 0V12H10a.5.5 0 0 0 0-1H8.5z"/>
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
