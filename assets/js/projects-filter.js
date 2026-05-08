/* NHA ARCHITECTS — projects-filter.js
   Filters the projects grid by category (exteriors / interiors / misc / all) */

(function () {
  'use strict';

  const buttons = document.querySelectorAll('.project-filter__btn');
  const items = document.querySelectorAll('.project-item');
  if (!buttons.length || !items.length) return;

  const setActive = (btn) => {
    buttons.forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
  };

  const applyFilter = (cat) => {
    items.forEach((item) => {
      const itemCat = item.dataset.category || '';
      const match = cat === 'all' || itemCat === cat;
      item.classList.toggle('is-hidden', !match);
    });
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      setActive(btn);
      applyFilter(btn.dataset.filter || 'all');
    });
  });
})();
