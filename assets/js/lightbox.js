/* NHA ARCHITECTS — lightbox.js
   Click any .project-item (or .lightbox-trigger) → fullscreen image with drop shadow.
   Prev/next arrows cycle through items without closing.
   Close on overlay click, X button, or ESC. Arrow keys navigate. */

(function () {
  'use strict';

  const triggers = document.querySelectorAll('.project-item, .lightbox-trigger');
  if (!triggers.length) return;

  // Build lightbox markup once
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.setAttribute('aria-hidden', 'true');
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.innerHTML = `
    <button class="lightbox__nav lightbox__nav--prev" type="button" aria-label="Previous image">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>
    <div class="lightbox__inner">
      <button class="lightbox__close" type="button" aria-label="Close image">&times;</button>
      <img class="lightbox__img" src="" alt="">
      <div class="lightbox__caption"></div>
    </div>
    <button class="lightbox__nav lightbox__nav--next" type="button" aria-label="Next image">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>
  `;
  document.body.appendChild(lightbox);

  const imgEl = lightbox.querySelector('.lightbox__img');
  const captionEl = lightbox.querySelector('.lightbox__caption');
  const closeBtn = lightbox.querySelector('.lightbox__close');
  const innerEl = lightbox.querySelector('.lightbox__inner');
  const prevBtn = lightbox.querySelector('.lightbox__nav--prev');
  const nextBtn = lightbox.querySelector('.lightbox__nav--next');

  let lastFocused = null;
  let currentList = []; // visible triggers at the moment of opening
  let currentIndex = 0;

  // Build the list of currently visible (un-filtered) triggers
  const buildVisibleList = () => {
    return Array.from(triggers).filter((t) => !t.classList.contains('is-hidden'));
  };

  const showAt = (index) => {
    if (!currentList.length) return;
    // wrap around
    if (index < 0) index = currentList.length - 1;
    if (index >= currentList.length) index = 0;
    currentIndex = index;
    const trigger = currentList[index];
    const img = trigger.querySelector('img');
    if (!img) return;
    const overlay = trigger.querySelector('.project-item__overlay');
    const caption = overlay ? overlay.textContent.trim() : (img.alt || '');
    imgEl.src = img.currentSrc || img.src;
    imgEl.alt = img.alt || '';
    captionEl.textContent = currentList.length > 1
      ? `${caption}  ·  ${index + 1} / ${currentList.length}`
      : caption;
    captionEl.style.display = caption || currentList.length > 1 ? 'block' : 'none';
  };

  const open = (clickedTrigger) => {
    currentList = buildVisibleList();
    currentIndex = currentList.indexOf(clickedTrigger);
    if (currentIndex === -1) currentIndex = 0;
    // hide arrows if there's only one item
    const showNav = currentList.length > 1;
    prevBtn.style.display = showNav ? '' : 'none';
    nextBtn.style.display = showNav ? '' : 'none';
    showAt(currentIndex);
    lastFocused = document.activeElement;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
    closeBtn.focus();
  };

  const close = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  };

  const next = () => showAt(currentIndex + 1);
  const prev = () => showAt(currentIndex - 1);

  triggers.forEach((trigger) => {
    if (!trigger.hasAttribute('tabindex')) trigger.setAttribute('tabindex', '0');
    if (!trigger.hasAttribute('role')) trigger.setAttribute('role', 'button');

    const handle = (e) => {
      if (e.target.closest('a')) return;
      const img = trigger.querySelector('img');
      if (!img) return;
      e.preventDefault();
      open(trigger);
    };

    trigger.addEventListener('click', handle);
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') handle(e);
    });
  });

  closeBtn.addEventListener('click', (e) => { e.stopPropagation(); close(); });
  prevBtn.addEventListener('click', (e) => { e.stopPropagation(); prev(); });
  nextBtn.addEventListener('click', (e) => { e.stopPropagation(); next(); });

  lightbox.addEventListener('click', (e) => {
    // close only when clicking the empty backdrop area
    if (e.target === lightbox) close();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') next();
    else if (e.key === 'ArrowLeft') prev();
  });
})();
