import { CONTACT_CONFIG } from './config.js';
document.documentElement.classList.add('js');

const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.getElementById('mobile-nav');
if (menuButton && mobileNav) {
  const setMenu = (open) => {
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    mobileNav.hidden = !open;
  };
  menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
  mobileNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !mobileNav.hidden) { setMenu(false); menuButton.focus(); }
  });
  window.matchMedia('(min-width: 641px)').addEventListener('change', (event) => {
    if (event.matches) setMenu(false);
  });
}

const form = document.getElementById('contact-form');
if (form) {
  const status = document.getElementById('form-status');
  const submitButton = form.querySelector('[type="submit"]');
  const nameInput = form.elements.namedItem('name');
  const emailInput = form.elements.namedItem('email');
  const messageInput = form.elements.namedItem('message');
  let submitting = false;
  submitButton.disabled = false;
  [nameInput, emailInput, messageInput].forEach((input) => input.addEventListener('input', () => input.setCustomValidity('')));

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (submitting) return;
    nameInput.setCustomValidity(nameInput.value.trim() ? '' : 'お名前を入力してください。');
    emailInput.value = emailInput.value.trim();
    messageInput.setCustomValidity(messageInput.value.trim() ? '' : 'お問い合わせ内容を入力してください。');
    if (!form.reportValidity()) return;

    // Native navigation displays the real Google Forms response in another tab.
    // Do not infer delivery from an opaque cross-origin fetch or iframe load.
    const outgoing = document.createElement('form');
    outgoing.method = 'post';
    outgoing.action = CONTACT_CONFIG.endpoint;
    outgoing.target = '_blank';
    outgoing.rel = 'noopener noreferrer';
    outgoing.acceptCharset = 'UTF-8';
    outgoing.hidden = true;
    const organization = form.elements.namedItem('organization').value.trim();
    const category = form.elements.namedItem('category').value;
    const payload = {
      [CONTACT_CONFIG.fields.name]: nameInput.value.trim(),
      [CONTACT_CONFIG.fields.email]: emailInput.value,
      [CONTACT_CONFIG.fields.message]: `【お問い合わせ種別】${category}\n【所属】${organization || '記載なし'}\n\n${messageInput.value.trim()}\n\n【プライバシーポリシー】同意済み`,
    };
    for (const [name, value] of Object.entries(payload)) {
      const input = document.createElement('input');
      input.type = 'hidden'; input.name = name; input.value = value;
      outgoing.append(input);
    }
    submitting = true;
    submitButton.disabled = true;
    document.body.append(outgoing);
    try {
      outgoing.submit();
      status.textContent = '送信結果は別タブでご確認ください。表示されない場合は、ブラウザのポップアップ設定をご確認ください。';
      status.focus();
    } catch {
      status.textContent = '送信画面を開けませんでした。時間をおいて、もう一度お試しください。';
      status.focus();
    } finally {
      outgoing.remove();
      // Retain entered values so users can recover from an external service error.
      window.setTimeout(() => { submitting = false; submitButton.disabled = false; }, 5000);
    }
  });
}
