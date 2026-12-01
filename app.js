/*
 * jctansg.github.io — homepage logic
 *
 * ES module. Imports { t, applyStaticI18n } from ./i18n.js and translates the
 * static markup on boot. Wires the language selector (each language lives in
 * its own HTML file) and the share button, then runs the cursor-follow glow
 * on cards (pointer devices only).
 */
import { t, applyStaticI18n } from './i18n.js';

// Translates all data-i18n markup before any other UI wiring runs.
applyStaticI18n();

/* ---------- toast ---------- */
// Handle for the pending auto-hide timer; cleared on each new toast so
// rapid successive messages don't flicker the element away early.
let toastTimer = null;
/**
 * Show a transient toast message; auto-hides after 2200ms.
 * @param {string} msg - text to display (rendered via textContent, so it is XSS-safe)
 * Side effect: creates a single .toast element in <body> on first use and
 * toggles its .show class; resets toastTimer.
 */
function toast(msg){
  let el = document.querySelector('.toast');
  if(!el){
    el = document.createElement('div');
    el.className = 'toast';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

/* ---------- Language selector ---------- */
// Custom dropdown: the button face swaps to a short code on small screens
// via CSS, while the menu always lists full names. Each language is a
// separate HTML file, so picking one navigates to it.
const langSelect = document.getElementById('langSelect');
if (langSelect) {
  const langBtn = langSelect.querySelector('.lang-btn');
  const langMenu = langSelect.querySelector('.lang-menu');
  const langItems = [...langMenu.querySelectorAll('li')];
  const langFull = langBtn.querySelector('.lang-full');
  const langCode = langBtn.querySelector('.lang-code');
  const curFile = location.pathname.split('/').pop() || 'index.html';
  // markLang syncs the button face (full name + short code) and aria state
  // to whichever language file this page actually is.
  /** Sync menu aria-selection and button label to the current language file. */
  const markLang = () => {
    langItems.forEach(li => {
      const on = li.dataset.value === curFile;
      li.setAttribute('aria-selected', on ? 'true' : 'false');
      if (on) { langFull.textContent = li.dataset.full; langCode.textContent = li.dataset.code; }
    });
  };
  /** Hide the dropdown menu and reset the trigger's aria-expanded state. */
  const closeLang = () => { langMenu.hidden = true; langBtn.setAttribute('aria-expanded', 'false'); };
  markLang();
  langBtn.addEventListener('click', e => {
    e.stopPropagation();
    const open = langMenu.hidden;
    langMenu.hidden = !open;
    langBtn.setAttribute('aria-expanded', String(open));
  });
  langItems.forEach(li => li.addEventListener('click', () => { location.href = li.dataset.value; }));
  document.addEventListener('click', e => { if (!langSelect.contains(e.target)) closeLang(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLang(); });
}

/* ---------- Share ---------- */
/**
 * Share the current page via the native share sheet, falling back to copying
 * the URL to the clipboard (with a "copied" toast).
 * @returns {Promise<void>}
 * Side effect: writes to clipboard on fallback. User-cancelled share sheets
 * and clipboard denials throw AbortError/SecurityError — silently ignored.
 */
async function sharePage(){
  const data = { title: document.title, url: location.href };
  try {
    if (navigator.share) { await navigator.share(data); }
    else {
      await navigator.clipboard.writeText(location.href);
      toast(t('nav.copied'));
    }
  } catch (e) {} // user cancelled the share sheet, or clipboard blocked — ignore silently
}
const shareBtn = document.getElementById('shareBtn');
if (shareBtn) shareBtn.addEventListener('click', sharePage);
const footShare = document.getElementById('footShare');
if (footShare) footShare.addEventListener('click', sharePage);

/* ---------- Contact dialog ---------- */
const contactSheet = document.getElementById('contactSheet');
const contactBtns = document.querySelectorAll('[data-contact-open]');
const contactForm = document.getElementById('contactForm');
const contactStatus = document.getElementById('contactStatus');
const cfSend = document.getElementById('cfSend');

/** Hide the contact dialog if it exists and is open. */
function closeContact(){ if (contactSheet) contactSheet.hidden = true; }
contactBtns.forEach(btn => btn.addEventListener('click', () => {
  if (!contactSheet) return;
  contactStatus.hidden = true; contactStatus.textContent = '';
  contactStatus.className = 'cStatus';
  contactSheet.hidden = false;
  const n = document.getElementById('cfName'); if (n) n.focus();
}));
document.querySelectorAll('[data-close-contact]').forEach(el => el.addEventListener('click', closeContact));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && contactSheet && !contactSheet.hidden) closeContact(); });

// Contact form submit: validate fields, POST urlencoded to the alwaysdata
// endpoint (with honeypot), show inline status, auto-close on success.
if (contactForm) contactForm.addEventListener('submit', async ev => {
  ev.preventDefault();
  if (cfSend.disabled) return;
  /** Render a status line under the form; ok=false → .err (red), ok=true → .ok (green). */
  const status = (msg, ok) => {
    contactStatus.hidden = false;
    contactStatus.textContent = msg;
    contactStatus.className = 'cStatus ' + (ok ? 'ok' : 'err');
  };
  const name = document.getElementById('cfName').value.trim();
  const email = document.getElementById('cfEmail').value.trim();
  const message = document.getElementById('cfMessage').value.trim();
  if (!name) { status(t('contact.errName'), false); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { status(t('contact.errEmail'), false); return; }
  if (message.length < 10) { status(t('contact.errMessage'), false); return; }
  cfSend.disabled = true;
  const sendLabel = cfSend.querySelector('span');
  const oldLabel = sendLabel ? sendLabel.textContent : '';
  if (sendLabel) sendLabel.textContent = t('contact.sending');
  try {
    const body = new URLSearchParams({
      name, email, message,
      // "website" is the honeypot — hidden from humans, bots fill it in;
      // the server fakes success and drops anything non-empty.
      website: document.querySelector('#contactForm [name="website"]').value || ''
    });
    const res = await fetch('https://jctansg.alwaysdata.net/contact/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
      body
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.ok) {
      contactForm.reset();
      status(t('contact.success'), true);
      setTimeout(closeContact, 2200);
    } else {
      status(t('contact.error'), false);
    }
  } catch (e) {
    status(t('contact.error'), false);
  } finally {
    cfSend.disabled = false;
    if (sendLabel) sendLabel.textContent = oldLabel;
  }
});

/* ---------- cursor-follow glow on cards (pointer devices only) ---------- */
if (matchMedia('(hover:hover)').matches) {
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });
}
