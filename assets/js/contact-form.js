/* NHA ARCHITECTS — contact-form.js
   Client-side validation + mailto fallback (no backend yet) */

(function () {
  'use strict';

  const form = document.querySelector('.contact-form');
  if (!form) return;

  const status = form.querySelector('.form__status');
  const fields = form.querySelectorAll('[required]');

  const showError = (field, msg) => {
    const wrap = field.closest('.form__field');
    if (!wrap) return;
    wrap.classList.add('has-error');
    const err = wrap.querySelector('.form__error');
    if (err) err.textContent = msg;
  };
  const clearError = (field) => {
    const wrap = field.closest('.form__field');
    if (!wrap) return;
    wrap.classList.remove('has-error');
    const err = wrap.querySelector('.form__error');
    if (err) err.textContent = '';
  };

  const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  fields.forEach((f) => {
    f.addEventListener('blur', () => {
      if (!f.value.trim()) showError(f, 'Required');
      else if (f.type === 'email' && !validEmail(f.value.trim())) showError(f, 'Invalid email');
      else clearError(f);
    });
    f.addEventListener('input', () => clearError(f));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let ok = true;
    fields.forEach((f) => {
      if (!f.value.trim()) { showError(f, 'Required'); ok = false; }
      else if (f.type === 'email' && !validEmail(f.value.trim())) { showError(f, 'Invalid email'); ok = false; }
    });
    if (!ok) {
      if (status) {
        status.classList.add('is-visible');
        status.classList.remove('is-success');
        status.textContent = 'Please correct the highlighted fields.';
      }
      return;
    }

    // Build mailto body as interim solution (no backend configured)
    const data = new FormData(form);
    const name = data.get('name') || '';
    const email = data.get('email') || '';
    const phone = data.get('phone') || '';
    const service = data.get('service') || '';
    const location = data.get('location') || '';
    const message = data.get('message') || '';

    const subject = encodeURIComponent('Website Inquiry — ' + name);
    const body = encodeURIComponent(
      'Name: ' + name +
      '\nEmail: ' + email +
      '\nPhone: ' + phone +
      '\nService of interest: ' + service +
      '\nProject location: ' + location +
      '\n\nMessage:\n' + message
    );
    window.location.href = 'mailto:noah@nha-arch.com?subject=' + subject + '&body=' + body;

    if (status) {
      status.classList.add('is-visible', 'is-success');
      status.textContent = 'Opening your email client… If nothing happens, please email noah@nha-arch.com directly.';
    }
  });
})();
