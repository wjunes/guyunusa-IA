/**
 * app.js — Punto de entrada de Guyunusa
 */
import { Router }        from './modules/router.js';
import { Store }         from './modules/store.js';
import { initTheme }     from './modules/theme.js';
import { initI18n }      from './modules/i18n.js';
import { initAuth }      from './services/auth.js';
import { EventBus }      from './modules/eventBus.js';
import { Platform,
         initKeyboard,
         initAppLifecycle,
         onNetworkChange } from './modules/native.js';

export const store = new Store({
  user:          null,
  token:         null,
  conversations: [],
  activeConvId:  null,
  messages:      [],
  loading:       false,
  sidebarOpen:   true,
  isOnline:      true,
  platform:      Platform.name,
});

export const router = new Router();

async function init() {
  // 1. Tema — primero para evitar flash
  try { await initTheme(); } catch(e) { console.warn('[app] initTheme:', e.message); }

  // 2. i18n — con fallback a español si falla
  try {
    await initI18n();
  } catch(e) {
    console.warn('[app] initI18n falló, usando español por defecto:', e.message);
    // Importar español directamente como fallback
    try {
      const { default: es } = await import('./i18n/es.js');
      // Exponer globalmente para que t() funcione aunque i18n no inicializó
      window.__i18n_fallback__ = es;
    } catch { /* silencioso */ }
  }

  // 3. Funciones nativas
  if (Platform.isCapacitor) {
    try { await initKeyboard(); }     catch(e) { console.warn('[app] initKeyboard:', e.message); }
    try { await initAppLifecycle({}); } catch(e) { console.warn('[app] initAppLifecycle:', e.message); }
  }

  // 4. Monitor de red
  try {
    onNetworkChange((connected) => {
      store.set('isOnline', connected);
      showNetworkBanner(connected);
    });
  } catch(e) { console.warn('[app] onNetworkChange:', e.message); }

  // 5. Restaurar sesión — con timeout propio para no bloquear
  try {
    await Promise.race([
      initAuth(store),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('initAuth timeout')), 8000)
      ),
    ]);
  } catch(e) {
    console.warn('[app] initAuth:', e.message);
    // Limpiar token roto si lo hubiera
    localStorage.removeItem('guyunusa_token');
    store.update({ user: null, token: null });
  }

  // 6. Rutas
  router.register('/login',    () => import('./pages/loginPage.js').then(m => m.mount()));
  router.register('/register', () => import('./pages/registerPage.js').then(m => m.mount()));
  router.register('/',         () => import('./pages/chatPage.js').then(m => m.mount()));
  router.register('/settings', () => import('./pages/settingsPage.js').then(m => m.mount()));
  router.register('/privacy',  () => import('./pages/privacyPage.js').then(m => m.mount()));

  router.setGuard((path) => {
    const pub = ['/login', '/register', '/privacy'];
    if (!pub.includes(path) && !store.get('user')) return '/login';
    return null;
  });

  // 7. Re-montar cuando cambia el idioma
  EventBus.on('lang:changed', () => router._resolve());

  // 8. Toast "Instalar app" en navegador móvil (solo una vez por sesión)
  if (Platform.isMobileBrowser) {
    showInstallToast();
  }

  // 9. Arrancar — siempre llega acá
  router.start();
}

function showNetworkBanner(connected) {
  const existing = document.getElementById('network-banner');
  if (existing) existing.remove();
  if (connected) return;
  const banner = document.createElement('div');
  banner.id = 'network-banner';
  banner.textContent = '⚠ Sin conexión a internet';
  banner.style.cssText = `
    position:fixed;top:0;left:0;right:0;
    background:#c0392b;color:white;
    text-align:center;font-size:13px;
    padding:8px;z-index:9999;
    font-family:system-ui,sans-serif;
  `;
  document.body.prepend(banner);
}


function showInstallToast() {
  // Solo una vez por sesión de navegador
  if (sessionStorage.getItem('install_toast_shown')) return;
  sessionStorage.setItem('install_toast_shown', '1');

  const PLAY_URL = 'https://play.google.com/store/apps/details?id=uy.guyunusa.app';
  const DURATION = 5000; // 5 segundos

  const toast = document.createElement('div');
  toast.id = 'install-toast';
  toast.setAttribute('role', 'button');
  toast.setAttribute('aria-label', 'Instalar app en Google Play');
  toast.style.cssText = `
    position:fixed;bottom:24px;left:50%;transform:translateX(-50%) translateY(100px);
    background:#1a1a2e;color:#fff;
    border:1.5px solid #7c5cbf;border-radius:14px;
    padding:12px 20px;
    display:flex;align-items:center;gap:10px;
    font-family:system-ui,sans-serif;font-size:14px;font-weight:600;
    box-shadow:0 4px 20px rgba(0,0,0,0.4);
    cursor:pointer;z-index:9998;
    transition:transform 0.35s cubic-bezier(.34,1.56,.64,1), opacity 0.3s ease;
    white-space:nowrap;
  `;
  toast.innerHTML = `
    <img src="https://play.google.com/favicon.ico" width="20" height="20" alt="" style="border-radius:4px;flex-shrink:0;">
    <span>📲 Instalar app</span>
    <span style="font-size:11px;opacity:.7;font-weight:400;">Gratis en Play Store</span>
  `;

  document.body.appendChild(toast);

  // Animar entrada
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });
  });

  const dismiss = () => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(100px)';
    setTimeout(() => toast.remove(), 350);
  };

  toast.addEventListener('click', () => {
    window.open(PLAY_URL, '_blank', 'noopener');
    dismiss();
  });

  setTimeout(dismiss, DURATION);
}
init().catch(err => {
  // Último recurso — si init() explota de todas formas
  console.error('[app] Error fatal en init():', err);
  router.start(); // intentar arrancar el router igual
});
