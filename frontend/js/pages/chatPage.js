import { clearApp, $ } from '../utils/dom.js';
import { store, router } from '../app.js';
import { EventBus } from '../modules/eventBus.js';
import { Platform, vibrate } from '../modules/native.js';
import { t } from '../modules/i18n.js';
import { logout } from '../services/auth.js';
import {
  sendMessageStream,
  loadConversations,
  loadMessages
} from '../services/chat.js';
import { renderSidebar } from '../components/sidebar.js';
import { renderHeader } from '../components/header.js';
import {
  renderInputBar,
  setInputLoading,
  getAttachedFile,
  clearAttachedFile,
  getAttachedImage,
  clearAttachedImage,
  getImageAction,
} from '../components/inputBar.js';
import {
  renderChatWindow,
  appendMessage,
  createStreamBubble,
  appendStreamChunk,
  finalizeStream,
  cancelStream
} from '../components/chatWindow.js';
import { openShareModal } from '../components/shareModal.js';
import { openPaymentModal } from '../components/paymentModal.js';
import { speakResponse, isVoiceModeActive } from '../components/voiceMode.js';
import { deleteConversation } from '../services/chat.js';
import { maybeShowLangBanner } from '../components/langBanner.js';
import {
  initSidebarResize,
  toggleSidebar
} from '../modules/sidebarResize.js';
import { renderMessageHtml, highlightCodeBlocks } from '../utils/messageFormat.js';

/**
 * Auto-detecta si el usuario quiere editar la imagen según su prompt.
 * Si el toggle ya está en 'edit', respeta eso. Si está en 'analyze' pero
 * el texto sugiere transformación, devuelve 'edit' automáticamente.
 */
const EDIT_PATTERNS = /\b(haz(?:la|lo|me)?|convier(?:te|tí)|cambia(?:le|la)?|ponele?|transforma|modifica|edit[aá]|quit[aá]|agreg[aá]|añad[eí]|remplaz[aá]|blanco\s*y\s*negro|sepia|invertí?|rot[aá]|gir[aá]|recort[aá]|oscurec[eé]|aclar[aá]|blur|desenfoc[aá]|pixe?l[aá]|escala\s*de\s*grises|redimension|resize|escal[aá]|nítid|sharpen|enfoc[aá]|espej[ao]|mirror|flip|voltear?|marca\s*de\s*agua|watermark|negativ|brill[oa]|bright|contrast|satur|crop|trim|reduc[ií]|achic[aá]|agrand[aá]|ampli[aá]|más\s*(?:chica|grande|pequeñ)|make\s*it|turn\s*it|change|convert|add|remove)|\d{1,3}\s*%/i;

function resolveImageAction(promptText) {
  const manualAction = getImageAction();
  if (manualAction === 'edit') return 'edit';
  // Auto-detectar intención de edición
  if (EDIT_PATTERNS.test(promptText)) return 'edit';
  return manualAction; // 'analyze' por defecto
}

window.__guyunusa__ = { EventBus, store };

export async function mount() {
  if (!store.get('user')) { router.navigate('/login'); return; }

  const isMobile = Platform.isCapacitor || window.innerWidth <= 768;

  const app = clearApp();
  app.innerHTML = `
    <div class="o-app" id="o-app">
      <div class="o-sidebar-overlay" id="sidebar-overlay"></div>
      <aside class="o-sidebar" id="o-sidebar"></aside>
      <div class="o-resize-handle" id="o-resize-handle"></div>
      <button class="o-sidebar-toggle" id="o-sidebar-toggle"
              aria-label="Mostrar/ocultar historial"></button>
      <div class="o-main">
        <div class="o-header"></div>
        <div class="o-chat"></div>
        <div class="o-inputbar"></div>
        <div class="o-footer"></div>
      </div>
    </div>
  `;

  store.update({ conversations: [], messages: [], activeConvId: null });

  try { await loadConversations(store); } catch { /* sin red */ }

  renderAll();
  initSidebarResize();
  mountFooter();
  registerEvents(isMobile);
  setTimeout(() => maybeShowLangBanner(), 1200);

  // Toast: sugerir crear contraseña si el usuario no tiene (Google login)
  const currentUser = store.get('user');
  if (currentUser && !currentUser.has_password && !localStorage.getItem('guy_pw_toast_shown')) {
    localStorage.setItem('guy_pw_toast_shown', '1');
    setTimeout(() => showPasswordToast(), 2000);
  }
}

function renderAll() {
  renderSidebar(store);
  renderHeader(store);
  renderChatWindow(store);
  renderInputBar(store);
}

function mountFooter() {
  const el = document.querySelector('.o-footer');
  if (!el) return;
  el.innerHTML = `
    <footer class="c-footer">
      <img class="c-footer__icon" src="assets/icons/guyunusa.ico" alt="Guyunusa"/>
      <span class="c-footer__brand">guyunusa.uy — IA Uruguaya</span>
      <span class="c-footer__sep">·</span><span>© 2026</span>
      <span class="c-footer__sep">·</span>
      <span>Desarrollado por: Willans Junes —
        <a class="c-footer__link" href="https://www.algoritmos.uy"
        target="_blank" rel="noopener noreferrer">www.algoritmos.uy</a>
      </span>
    </footer>`;
}

function registerEvents(isMobile) {
  ['sidebar:toggle', 'sidebar:close', 'conv:new', 'conv:select', 'conv:deleted',
    'conv:delete-request', 'conv:share', 'message:send', 'user:logout',
  ].forEach(ev => EventBus.off(ev));

  EventBus.on('sidebar:toggle', () => onSidebarToggle(isMobile));
  EventBus.on('sidebar:close', closeSidebar);
  EventBus.on('conv:new', onNewConv);
  EventBus.on('conv:select', id => onConvSelect(id, isMobile));
  EventBus.on('conv:deleted', onConvDeleted);
  EventBus.on('conv:delete-request', id => onDeleteRequest(id));
  EventBus.on('conv:share', id => openShareModal(id));
  EventBus.on('message:send', onMessageSend);
  EventBus.on('user:logout', onLogout);

  $('#sidebar-overlay')?.addEventListener('click', closeSidebar);
  store.subscribe('conversations', () => { renderSidebar(store); renderHeader(store); });
}

function openSidebar() {
  $('#o-sidebar')?.classList.add('o-sidebar--open');
  $('#sidebar-overlay')?.classList.add('o-sidebar-overlay--visible');
  store.set('sidebarOpen', true);
}
function closeSidebar() {
  if (window.innerWidth <= 768) {
    const sidebar = document.getElementById('o-sidebar');
    if (sidebar?.classList.contains('o-sidebar--open')) toggleSidebar();
  } else {
    $('#o-sidebar')?.classList.remove('o-sidebar--open');
    $('#sidebar-overlay')?.classList.remove('o-sidebar-overlay--visible');
  }
  store.set('sidebarOpen', false);
}
function onSidebarToggle(isMobile) {
  if (isMobile) store.get('sidebarOpen') ? closeSidebar() : openSidebar();
  else document.getElementById('o-sidebar-toggle')?.click();
}

function onNewConv() {
  store.update({ activeConvId: null, messages: [] });
  renderHeader(store); renderChatWindow(store); renderInputBar(store);
  closeSidebar();
  setTimeout(() => document.getElementById('chat-input')?.focus(), 1000);
}

async function onConvSelect(id, isMobile) {
  if (window.innerWidth <= 768 || isMobile) closeSidebar();
  if (store.get('activeConvId') === id) return;
  try {
    await loadMessages(id, store);
    renderSidebar(store); renderHeader(store); renderChatWindow(store); renderInputBar(store);
    setTimeout(() => document.getElementById('chat-input')?.focus(), 1000);
  } catch (err) { showError(err.message); }
}

function onConvDeleted() { renderSidebar(store); renderHeader(store); renderChatWindow(store); }

async function onDeleteRequest(id) {
  const tr = t();
  const ok = await showConfirm(
    tr?.chat?.deleteConvTitle || 'Eliminar conversación',
    tr?.chat?.deleteConvBody || '¿Eliminás esta conversación?',
    tr?.chat?.delete || 'Eliminar',
    tr?.chat?.cancel || 'Cancelar',
  );
  if (!ok) return;
  try {
    await deleteConversation(id, store);
    renderSidebar(store); renderHeader(store);
    if (store.get('activeConvId') === id) {
      store.update({ activeConvId: null, messages: [] });
      renderChatWindow(store); renderInputBar(store);
    }
  } catch (err) { showError(err.message); }
}

/* ══════════════════════════════════════════════════════════
   MENSAJE CON STREAMING — con soporte de archivo adjunto
   ══════════════════════════════════════════════════════════ */
async function onMessageSend(text) {
  if (store.get('loading')) return;
  await vibrate('light');

  // Leer archivo e imagen adjuntos ANTES de limpiar el input
  const fileData = getAttachedFile();
  const imageData = getAttachedImage();

  // Mostrar mensaje del usuario
  const userMsgText = text || (imageData ? `[Imagen: ${imageData.filename}]` : (fileData ? `[Archivo: ${fileData.filename}]` : ''));
  appendMessage({ role: 'user', content: userMsgText, created_at: new Date().toISOString() }, store);

  // Si hay imagen, mostrar thumbnail en el mensaje del usuario
  if (imageData) {
    injectImagePreviewToLastUserMsg(imageData);
    clearAttachedImage();
  }

  // Si hay archivo, mostrar chip en el mensaje del usuario
  if (fileData) {
    injectFileChipToLastUserMsg(fileData);
    clearAttachedFile();
  }

  const streamRef = createStreamBubble();
  let streamBuf = '';
  let abortCtrl = new AbortController();
  let streamStopped = false;

  const stopStream = () => {
    if (streamStopped) return;
    streamStopped = true;
    abortCtrl.abort();
    if (streamBuf.trim()) {
      finalizeStream(streamRef, streamBuf + ' ▌');
    } else {
      cancelStream(streamRef, 'Respuesta detenida.');
    }
  };

  setInputLoading(true, stopStream, text);

  await sendMessageStream(text, store.get('activeConvId'), store, {
    signal: abortCtrl.signal,
    fileName: fileData?.filename || null,
    fileContent: fileData?.content || null,
    imageData: imageData?.base64 || null,
    imageAction: imageData ? resolveImageAction(text) : null,

    onStart: (_convId) => { },

    onChunk: (chunk) => {
      if (streamStopped) return;
      streamBuf = appendStreamChunk(streamRef, chunk, streamBuf);
    },

    onContinuing: (continuation, max) => {
      if (streamStopped) return;
      const indicator = '\n\n*Continuando...*\n\n';
      streamBuf = appendStreamChunk(streamRef, indicator, streamBuf);
    },

    onGeneratingImage: () => {
      if (!streamRef?.bubbleEl) return;
      const ind = document.createElement('div');
      ind.id = 'imagegen-indicator';
      ind.className = 'c-imagegen-loading';
      ind.innerHTML = '<div class="c-imagegen-loading__spinner"></div><span>🎨 Generando imagen, esperá unos segundos...</span>';
      streamRef.bubbleEl.parentNode?.insertBefore(ind, streamRef.bubbleEl.nextSibling);
    },

    onDone: async (convId, _provider, evt) => {
      if (streamStopped) return;
      finalizeStream(streamRef, streamBuf);
      await vibrate('light');

      // Modo voz: leer la respuesta en voz alta
      if (isVoiceModeActive() && streamBuf) {
        speakResponse(streamBuf, () => {
          // Al terminar de leer, reabrir micrófono para seguir la conversación
          const micBtn = document.getElementById('btn-mic');
          if (micBtn && !micBtn.classList.contains('c-input-bar__mic--active')) {
            micBtn.click();
          }
        });
      }

      // Videos de YouTube
      if (evt?.videos?.length && streamRef?.bubbleEl) {
        const container = document.createElement('div');
        container.className = 'c-media-videos';
        evt.videos.forEach(v => {
          const cleanTitle = (v.title || '').replace(/[<>"]/g, '');
          const thumb = v.thumbnail || `https://img.youtube.com/vi/${v.videoId}/hqdefault.jpg`;
          container.innerHTML += `
            <a href="https://www.youtube.com/watch?v=${v.videoId}"
               target="_blank" rel="noopener noreferrer"
               class="c-media-embed" title="${cleanTitle}">
              <div class="c-media-embed__thumb">
                <img src="${thumb}" alt="${cleanTitle}" loading="lazy"/>
                <div class="c-media-embed__play">▶</div>
              </div>
              <div class="c-media-embed__caption">${cleanTitle}</div>
            </a>`;
        });
        streamRef.bubbleEl.parentNode?.insertBefore(container, streamRef.bubbleEl.nextSibling);
      }

      // Imágenes buscadas
      if (evt?.images?.length && streamRef?.bubbleEl) {
        const imgContainer = document.createElement('div');
        imgContainer.className = 'c-media-images';
        evt.images.forEach(img => {
          const cleanTitle = (img.title || '').replace(/[<>"]/g, '');
          const thumbUrl = img.thumbnail || img.url;
          const fullUrl = img.url || img.thumbnail;
          imgContainer.innerHTML += `
            <a href="${fullUrl}" target="_blank" rel="noopener noreferrer"
               class="c-media-image" title="${cleanTitle}">
              <img src="${thumbUrl}" alt="${cleanTitle}" loading="lazy"
                   onerror="this.parentElement.style.display='none'"/>
            </a>`;
        });
        const insertAfter = streamRef.bubbleEl.nextSibling?.classList?.contains('c-media-videos')
          ? streamRef.bubbleEl.nextSibling : streamRef.bubbleEl;
        insertAfter.parentNode?.insertBefore(imgContainer, insertAfter.nextSibling);
      }

      // Imagen generada con IA
      if ((evt?.generatedImage?.dataUrl || evt?.generatedImage?.imageUrl) && streamRef?.bubbleEl) {
        // Remover indicador de carga
        document.getElementById('imagegen-indicator')?.remove();
        const imgSrc = evt.generatedImage.dataUrl || evt.generatedImage.imageUrl;
        const genContainer = document.createElement('div');
        genContainer.className = 'c-media-generated';
        genContainer.innerHTML = `
          <div class="c-media-generated__wrap">
            <img src="${imgSrc}" alt="Imagen generada por Guyunusa"
                 class="c-media-generated__img" loading="lazy"/>
            <span class="c-media-generated__badge">🎨 Generada por IA</span>
          </div>
          <div class="c-media-generated__actions">
            <button class="c-media-generated__btn" data-action="download" title="Descargar imagen"
                    style="color:var(--text-secondary, #a89e8e)">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              <span>Descargar</span>
            </button>
          </div>`;

        // Handler de descarga
        genContainer.querySelector('[data-action="download"]')?.addEventListener('click', async () => {
          try {
            const resp = await fetch(imgSrc);
            const blob = await resp.blob();
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'guyunusa-imagen-' + Date.now() + '.jpg';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
          } catch {
            // Fallback: abrir en nueva pestaña
            window.open(imgSrc, '_blank');
          }
        });
        let insertAfter = streamRef.bubbleEl;
        if (insertAfter.nextSibling?.classList?.contains('c-media-videos')) insertAfter = insertAfter.nextSibling;
        if (insertAfter.nextSibling?.classList?.contains('c-media-images')) insertAfter = insertAfter.nextSibling;
        insertAfter.parentNode?.insertBefore(genContainer, insertAfter.nextSibling);
      }

      // Imagen editada con Pollinations kontext (Fase 2)
      if (evt?.editedImage && streamRef?.bubbleEl) {
        // Remover indicador de carga
        document.getElementById('imagegen-indicator')?.remove();
        const editContainer = document.createElement('div');
        editContainer.className = 'c-media-generated';
        editContainer.innerHTML = `
          <div class="c-media-generated__wrap">
            <img src="${evt.editedImage}" alt="Imagen editada por Guyunusa"
                 class="c-media-generated__img" loading="lazy"/>
            <span class="c-media-generated__badge">✨ Editada por IA</span>
          </div>
          <div class="c-media-generated__actions">
            <button class="c-media-generated__btn" data-action="download" title="Descargar imagen"
                    style="color:var(--text-secondary, #a89e8e)">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              <span>Descargar</span>
            </button>
          </div>`;

        // Handler de descarga
        editContainer.querySelector('[data-action="download"]')?.addEventListener('click', async () => {
          try {
            const resp = await fetch(evt.editedImage);
            const blob = await resp.blob();
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'guyunusa-editada-' + Date.now() + '.png';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
          } catch {
            window.open(evt.editedImage, '_blank');
          }
        });
        let editInsertAfter = streamRef.bubbleEl;
        if (editInsertAfter.nextSibling?.classList?.contains('c-media-videos')) editInsertAfter = editInsertAfter.nextSibling;
        if (editInsertAfter.nextSibling?.classList?.contains('c-media-images')) editInsertAfter = editInsertAfter.nextSibling;
        editInsertAfter.parentNode?.insertBefore(editContainer, editInsertAfter.nextSibling);
      }

      // Si había archivo y la respuesta contiene código → botón de descarga
      if (fileData) {
        addDownloadButtonIfCodePresent(streamRef, fileData.filename);
      }

      if (convId && !store.get('activeConvId')) {
        store.set('activeConvId', convId);
        await loadConversations(store).catch(() => { });
        renderSidebar(store);
        renderHeader(store);
      }
    },

    onError: (msg) => {
      if (streamStopped) return;

      // Si es cuota agotada → modal de upgrade en vez de error en la burbuja
      const m = (msg || '').toLowerCase();
      const isQuota = m.includes('alcanzaste') || m.includes('diario de uso') || m.includes('quota');
      if (isQuota) {
        // Limpiar la burbuja del stream sin mostrar error
        if (streamRef?.bubbleEl) streamRef.bubbleEl.remove();
        showQuotaModal();
        return;
      }

      cancelStream(streamRef, msg || t()?.chat?.errorConn || 'Error de conexión');
    },
  });

  setInputLoading(false, null, streamStopped ? text : '');
  abortCtrl = null;
  setTimeout(() => document.getElementById('chat-input')?.focus(), 1000);
}

/**
 * Inyecta un chip visual en el último mensaje del usuario para indicar
 * que se adjuntó un archivo. No afecta el texto guardado en BD.
 */
function injectFileChipToLastUserMsg(fileData) {
  const msgs = document.querySelectorAll('.c-message--user .c-message__bubble');
  const bubble = msgs[msgs.length - 1];
  if (!bubble) return;

  const chip = document.createElement('div');
  chip.className = 'c-message__file-chip';
  chip.innerHTML = `
    <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
      <path d="M4 0h5.293A1 1 0 0 1 10 .293L13.707 4a1 1 0 0 1 .293.707V14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2m5.5 1.5v2a1 1 0 0 0 1 1h2z"/>
    </svg>
    <span>${escHTML(fileData.filename)}</span>
  `;
  bubble.appendChild(chip);
}

function injectImagePreviewToLastUserMsg(imageData) {
  const msgs = document.querySelectorAll('.c-message--user .c-message__bubble');
  const bubble = msgs[msgs.length - 1];
  if (!bubble) return;

  const wrapper = document.createElement('div');
  wrapper.className = 'c-message__image-preview';
  const img = document.createElement('img');
  img.src = imageData.base64;
  img.alt = imageData.filename || 'Imagen adjunta';
  img.className = 'c-message__image-thumb';
  wrapper.appendChild(img);
  bubble.appendChild(wrapper);
}

/**
 * Si la respuesta tiene un bloque de código y el archivo adjunto era CSV/TXT/etc.,
 * conserva el botón legacy de descarga con el nombre del archivo original.
 * Los botones contextuales (CSV, MD, TXT) ya los agrega finalizeStream vía buildDownloadButtons.
 * Esta función solo agrega el botón de descarga cuando el usuario subió un archivo
 * con extensión reconocida y quiere descargar la respuesta en ese mismo formato.
 */
function addDownloadButtonIfCodePresent(streamRef, originalFilename) {
  if (!streamRef?.bubbleEl || !originalFilename) return;
  const codeEl = streamRef.bubbleEl.querySelector('pre code');
  if (!codeEl) return;

  const ext = (originalFilename.split('.').pop() || '').toLowerCase();
  // Solo si el archivo original tenía extensión descargable relevante
  const relevantExts = new Set(['csv', 'txt', 'tsv', 'json', 'xml', 'sql', 'md', 'yaml', 'yml']);
  if (!relevantExts.has(ext)) return;

  const codeContent = codeEl.textContent || '';
  const meta = streamRef.bodyEl?.querySelector('.c-message__meta');
  if (!meta) return;

  // Evitar duplicado si buildDownloadButtons ya insertó un botón para el mismo formato
  const alreadyHasBtn = [...meta.querySelectorAll('.c-message__download-btn')]
    .some(b => b.title.includes(`.${ext}`));
  if (alreadyHasBtn) return;

  const btn = document.createElement('button');
  btn.className = 'c-message__download-btn';
  btn.title = `Descargar ${originalFilename}`;
  btn.setAttribute('aria-label', 'Descargar archivo');
  btn.innerHTML = `${iconDownload()}<span class="c-message__download-label">${ext.toUpperCase()}</span>`;
  btn.addEventListener('click', () => downloadFile(codeContent, originalFilename));
  meta.appendChild(btn);
}

function downloadFile(content, filename) {
  const ext = (filename.split('.').pop() || '').toLowerCase();
  const isCsv = ext === 'csv';
  const mime = isCsv ? 'text/csv;charset=utf-8' : 'text/plain;charset=utf-8';
  const bom = isCsv ? '﻿' : ''; // BOM para Excel UTF-8 con tildes y ñ
  const blob = new Blob([bom + content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function onLogout() { logout(store); router.navigate('/login'); }

/* ── Confirm modal ── */
function showConfirm(title, body, confirmLabel, cancelLabel) {
  return new Promise(resolve => {
    const overlay = document.createElement('div');
    overlay.className = 'c-modal-overlay';
    overlay.innerHTML = `
      <div class="c-modal" role="dialog" aria-modal="true">
        <div class="c-modal__title">${title}</div>
        <div class="c-modal__body">${body}</div>
        <div class="c-modal__actions">
          <button class="btn btn--ghost" id="mc">${cancelLabel}</button>
          <button class="btn btn--primary" id="mk"
                  style="width:auto;background:#c0392b;">${confirmLabel}</button>
        </div>
      </div>`;
    document.body.appendChild(overlay);
    const close = val => { overlay.remove(); resolve(val); };
    overlay.querySelector('#mc').addEventListener('click', () => close(false));
    overlay.querySelector('#mk').addEventListener('click', () => close(true));
    overlay.addEventListener('click', e => { if (e.target === overlay) close(false); });
  });
}

function showError(msg) {
  const existing = document.getElementById('chat-error');
  if (existing) existing.remove();
  const el = document.createElement('div');
  el.id = 'chat-error'; el.textContent = msg;
  el.style.cssText = `position:fixed;bottom:100px;left:50%;transform:translateX(-50%);
    background:#c0392b;color:white;padding:10px 20px;border-radius:8px;
    font-size:14px;z-index:300;box-shadow:0 4px 16px rgba(0,0,0,.2);white-space:nowrap;`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 4000);
}

function escHTML(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function iconDownload() {
  return `<svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor">
    <path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5"/>
    <path d="M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708z"/>
  </svg>`;
}

/* ── renderMessageBubble / renderMessageContent (helpers internos) ── */
function renderMessageBubble(message) {
  const container = document.createElement('div');
  container.className = 'c-message';

  const avatar = document.createElement('div');
  avatar.className = 'c-message__avatar';
  avatar.style.backgroundImage = `url(${message.role === 'user' ? store.get('user')?.avatar : 'assets/icons/gpt.png'})`;
  container.appendChild(avatar);

  const contentEl = document.createElement('div');
  contentEl.className = 'c-message__content';
  renderMessageContent(contentEl, message);
  container.appendChild(contentEl);

  return container;
}

function renderMessageContent(contentEl, message) {
  const raw = message?.content || '';
  const html = renderMessageHtml(raw);

  contentEl.innerHTML = html;
  highlightCodeBlocks(contentEl);

  requestAnimationFrame(() => {
    if (window.hljs) {
      contentEl.querySelectorAll('pre.c-code-block code, pre code').forEach((el) => {
        window.hljs.highlightElement(el);
      });
    }
  });
}

/* ── Modal de cuota agotada — CTA para upgrade a Pro ── */
function showQuotaModal() {
  // Quitar modal previo si existe
  document.getElementById('quota-modal-overlay')?.remove();

  const overlay = document.createElement('div');
  overlay.id = 'quota-modal-overlay';
  overlay.style.cssText = `
    position:fixed;inset:0;z-index:9999;
    display:flex;align-items:center;justify-content:center;
    background:rgba(0,0,0,.45);
    animation:fadeIn .2s ease;
  `;

  overlay.innerHTML = `
    <div style="
      background:var(--bg-primary,#fff);
      border-radius:16px;
      padding:28px 24px;
      max-width:340px;width:90%;
      text-align:center;
      box-shadow:0 12px 40px rgba(0,0,0,.25);
    ">
      <div style="font-size:40px;line-height:1;margin-bottom:12px;">🚀</div>
      <h3 style="
        margin:0 0 8px;
        font-size:18px;
        font-weight:700;
        color:var(--text-primary,#1a1a1a);
      ">¡Alcanzaste tu límite diario!</h3>
      <p style="
        margin:0 0 20px;
        font-size:14px;
        color:var(--text-secondary,#666);
        line-height:1.4;
      ">
        Pasate al <strong>Plan Pro</strong> y disfrutá de uso ilimitado, respuestas más largas y acceso prioritario.
      </p>
      <button id="quota-upgrade-btn" style="
        width:100%;padding:12px;
        border:none;border-radius:10px;
        background:var(--accent,#2e7d32);
        color:#fff;font-size:15px;font-weight:600;
        cursor:pointer;
        transition:background .15s;
      ">✦ Pasate a Pro</button>
      <button id="quota-close-btn" style="
        width:100%;padding:10px;margin-top:8px;
        border:none;border-radius:10px;
        background:transparent;
        color:var(--text-muted,#999);font-size:13px;
        cursor:pointer;
      ">Vuelvo mañana</button>
    </div>
  `;

  document.body.appendChild(overlay);

  // Upgrade → abre el modal de pago (igual que en Settings)
  document.getElementById('quota-upgrade-btn').addEventListener('click', () => {
    overlay.remove();
    openPaymentModal();
  });

  // Cerrar
  document.getElementById('quota-close-btn').addEventListener('click', () => {
    overlay.remove();
  });

  // Cerrar al tocar fuera
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.remove();
  });
}

/* ── Toast: crear contraseña para multiplataforma ── */
function showPasswordToast() {
  const toast = document.createElement('div');
  toast.style.cssText = `
    position:fixed; bottom:24px; left:50%; transform:translateX(-50%);
    max-width:420px; width:92%; padding:14px 18px;
    background:var(--bg-primary,#fff);
    border:1px solid var(--border,#e0e0e0);
    border-left:4px solid var(--accent,#2e7d32);
    border-radius:12px;
    box-shadow:0 8px 24px rgba(0,0,0,.15);
    font-size:13.5px; line-height:1.5;
    color:var(--text-secondary,#444);
    z-index:9999;
    display:flex; align-items:flex-start; gap:10px;
    animation:slideUp .3s ease;
  `;
  toast.innerHTML = `
    <span style="font-size:20px;line-height:1;flex-shrink:0">💡</span>
    <span>Accedé a <strong>Configuración</strong> para crear una contraseña y poder iniciar sesión en la app móvil y de escritorio.</span>
    <button style="border:none;background:none;font-size:18px;line-height:1;color:var(--text-muted,#999);cursor:pointer;flex-shrink:0;padding:0 2px">&times;</button>
  `;

  const style = document.createElement('style');
  style.textContent = '@keyframes slideUp{from{opacity:0;transform:translateX(-50%) translateY(20px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}';
  document.head.appendChild(style);
  document.body.appendChild(toast);

  const dismiss = () => { toast.remove(); style.remove(); };
  toast.querySelector('button').addEventListener('click', dismiss);
  setTimeout(dismiss, 20000);
}
