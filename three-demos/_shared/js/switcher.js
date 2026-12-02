/* NHA three demos: demo switcher pill.
   REVIEW SCAFFOLDING. Strip this file, its <script data-demo-scaffold> tag and the
   .demo-switcher rules in base.css when a winner is promoted.
   The current demo comes from <html data-demo="1|2|3">. */
(function () {
  'use strict';
  var current = document.documentElement.getAttribute('data-demo') || '';
  var items = [
    { label: 'ALL 4', href: '../index.html', cls: 'demo-switcher__all', title: 'All four options' },
    { label: '1', href: '../curb-appeal/index.html', id: '1', title: 'Demo 1, Curb Appeal' },
    { label: '2', href: '../off-the-page/index.html', id: '2', title: 'Demo 2, Off the Page' },
    { label: '3', href: '../board-ready/index.html', id: '3', title: 'Demo 3, Board Ready' },
    { label: '4', href: '../../index.html', blank: true, title: 'Option 4, the site from earlier this year (opens in a new tab)' }
  ];

  function build() {
    if (document.querySelector('.demo-switcher')) return;
    var nav = document.createElement('nav');
    nav.className = 'demo-switcher';
    nav.setAttribute('data-demo-scaffold', '');
    nav.setAttribute('aria-label', 'Switch between the home page demos');
    items.forEach(function (it) {
      var a = document.createElement('a');
      a.href = it.href;
      a.textContent = it.label;
      a.setAttribute('aria-label', it.title);
      a.title = it.title;
      if (it.cls) a.className = it.cls;
      if (it.blank) { a.target = '_blank'; a.rel = 'noopener'; }
      if (it.id && it.id === current) a.setAttribute('aria-current', 'page');
      nav.appendChild(a);
    });
    document.body.appendChild(nav);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
