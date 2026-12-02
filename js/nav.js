/* ============================================================
   NHA ARCHITECTS — nav.js
   Shared nav + footer injector
   ALWAYS strips existing nav/footer before injecting fresh.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- STRIP EXISTING ---------- */
  var selectors = ['.site-header', '.mobile-nav', '.site-footer', '.footer-bottom', '.lws-footer'];
  selectors.forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (el) { el.remove(); });
  });

  /* ---------- HELPERS ---------- */
  var currentPage = (window.location.pathname.split('/').pop() || 'home.html').toLowerCase();
  if (currentPage === 'home') currentPage = 'home.html';   /* hosts that drop the .html extension */
  if (currentPage === '' || currentPage === 'home.html') {
    document.body.classList.add('is-home');
  }
  function isActive(href) {
    var h = (href || '').toLowerCase();
    if (h === currentPage) return true;
    if (currentPage === '' && h === 'home.html') return true;
    return false;
  }
  function ac(href) { return isActive(href) ? ' active' : ''; }

  /* ---------- NAV HTML ---------- */
  var headerHTML = ''
    + '<header class="site-header">'
    + '  <div class="nav-bubble">'
    + '    <a href="home.html" class="nav-bubble__logo" aria-label="NHA Architects home">'
    + '      <img src="images/logowhite-trans.png" alt="NHA Architects">'
    + '    </a>'
    + '    <div class="nav-bubble__links">'
    + '      <a href="home.html" class="nav-bubble__link' + ac('home.html') + '">HOME</a>'
    + '      <a href="about.html" class="nav-bubble__link' + ac('about.html') + '">ABOUT</a>'
    + '      <div class="nav-dropdown">'
    + '        <button class="nav-dropdown__trigger" aria-haspopup="true" aria-expanded="false">'
    + '          SERVICES <svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>'
    + '        </button>'
    + '        <div class="nav-dropdown__menu">'
    + '          <a href="custom-home-design.html">CUSTOM HOME DESIGN</a>'
    + '          <a href="home-additions.html">HOME ADDITIONS</a>'
    + '          <a href="home-renovations.html">HOME RENOVATIONS</a>'
    + '          <a href="planning-zoning.html">PLANNING &amp; ZONING</a>'
    + '        </div>'
    + '      </div>'
    + '      <div class="nav-dropdown">'
    + '        <button class="nav-dropdown__trigger" aria-haspopup="true" aria-expanded="false">'
    + '          CASE STUDIES <svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>'
    + '        </button>'
    + '        <div class="nav-dropdown__menu">'
    + '          <a href="case-study-1.html">CASE STUDY 1</a>'
    + '          <a href="case-study-2.html">CASE STUDY 2</a>'
    + '          <a href="case-study-3.html">CASE STUDY 3</a>'
    + '        </div>'
    + '      </div>'
    + '      <a href="projects.html" class="nav-bubble__link' + ac('projects.html') + '">PROJECTS</a>'
    + '      <a href="service-areas.html" class="nav-bubble__link' + ac('service-areas.html') + '">SERVICE AREAS</a>'
    + '      <a href="contact.html" class="nav-bubble__cta">CONTACT</a>'
    + '    </div>'
    + '    <button class="hamburger" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-nav">'
    + '      <span></span><span></span><span></span>'
    + '    </button>'
    + '  </div>'
    + '</header>';

  var mobileHTML = ''
    + '<nav id="mobile-nav" class="mobile-nav" aria-hidden="true" aria-label="Mobile navigation">'
    + '  <a href="home.html">HOME</a>'
    + '  <a href="about.html">ABOUT</a>'
    + '  <div class="mobile-nav__group">'
    + '    <div class="mobile-nav__group-title">SERVICES</div>'
    + '    <a href="custom-home-design.html">CUSTOM HOME DESIGN</a>'
    + '    <a href="home-additions.html">HOME ADDITIONS</a>'
    + '    <a href="home-renovations.html">HOME RENOVATIONS</a>'
    + '    <a href="planning-zoning.html">PLANNING &amp; ZONING</a>'
    + '  </div>'
    + '  <div class="mobile-nav__group">'
    + '    <div class="mobile-nav__group-title">CASE STUDIES</div>'
    + '    <a href="case-study-1.html">CASE STUDY 1</a>'
    + '    <a href="case-study-2.html">CASE STUDY 2</a>'
    + '    <a href="case-study-3.html">CASE STUDY 3</a>'
    + '  </div>'
    + '  <a href="projects.html">PROJECTS</a>'
    + '  <a href="service-areas.html">SERVICE AREAS</a>'
    + '  <a href="contact.html">CONTACT</a>'
    + '</nav>';

  /* ---------- FOOTER HTML ---------- */
  var year = new Date().getFullYear();
  var footerHTML = ''
    + '<footer class="site-footer">'
    + '  <div class="footer-grid">'
    + '    <div class="site-footer__brand">'
    + '      <img src="images/logowhite-trans.png" alt="NHA Architects">'
    + '      <p>Residential architecture, additions, renovations, and zoning approvals across Bergen County and the tri-state region.</p>'
    + '      <p style="margin-top:0.75rem;"><a href="https://www.facebook.com/nha.arch?ref=embed_page" target="_blank" rel="noopener" style="color:rgba(255,255,255,0.8);">Facebook</a></p>'
    + '    </div>'
    + '    <div>'
    + '      <h4>Quick Links</h4>'
    + '      <ul>'
    + '        <li><a href="about.html">About</a></li>'
    + '        <li><a href="custom-home-design.html">Custom Home Design</a></li>'
    + '        <li><a href="home-additions.html">Home Additions</a></li>'
    + '        <li><a href="home-renovations.html">Home Renovations</a></li>'
    + '        <li><a href="planning-zoning.html">Planning &amp; Zoning</a></li>'
    + '      </ul>'
    + '    </div>'
    + '    <div>'
    + '      <h4>Explore</h4>'
    + '      <ul>'
    + '        <li><a href="projects.html">Projects</a></li>'
    + '        <li><a href="case-study-1.html">Case Study 1</a></li>'
    + '        <li><a href="case-study-2.html">Case Study 2</a></li>'
    + '        <li><a href="case-study-3.html">Case Study 3</a></li>'
    + '        <li><a href="service-areas.html">Service Areas</a></li>'
    + '      </ul>'
    + '    </div>'
    + '    <div>'
    + '      <h4>Contact</h4>'
    + '      <ul>'
    + '        <li><a href="tel:+12014944224">(201) 494-4224</a></li>'
    + '        <li><a href="mailto:noah@nha-arch.com">noah@nha-arch.com</a></li>'
    + '        <li>Bergen County, New Jersey</li>'
    + '        <li style="margin-top:0.75rem;"><a href="contact.html" style="color:var(--color-orange);">Schedule a Consultation</a></li>'
    + '      </ul>'
    + '    </div>'
    + '  </div>'
    + '  <div class="footer-bottom">'
    + '    <div>&copy; ' + year + ' NHA Architects. All rights reserved.</div>'
    + '    <div class="lws-credit">'
    + '      <span class="lws-credit__text">Powered by <a href="https://livewebstudios.com" target="_blank" rel="noopener">Live Web Studios</a></span>'
    + '      <a href="https://livewebstudios.com" target="_blank" rel="noopener" class="lws-badge" aria-label="Verified &amp; Secured by Live Web Studios">'
    + '        <img src="images/verifiedsecured.png" alt="Verified &amp; Secured by Live Web Studios">'
    + '      </a>'
    + '    </div>'
    + '  </div>'
    + '</footer>';

  /* ---------- INJECT ---------- */
  document.body.insertAdjacentHTML('afterbegin', mobileHTML);
  document.body.insertAdjacentHTML('afterbegin', headerHTML);
  document.body.insertAdjacentHTML('beforeend', footerHTML);

  /* ---------- STICKY HEADER ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- HAMBURGER ---------- */
  var hamburger = document.querySelector('.hamburger');
  var mobileNav = document.querySelector('.mobile-nav');
  if (hamburger && mobileNav) {
    function openMenu() {
      hamburger.classList.add('is-active');
      hamburger.setAttribute('aria-expanded', 'true');
      mobileNav.classList.add('is-open');
      mobileNav.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
    function closeMenu() {
      hamburger.classList.remove('is-active');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileNav.classList.remove('is-open');
      mobileNav.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
    hamburger.addEventListener('click', function () {
      mobileNav.classList.contains('is-open') ? closeMenu() : openMenu();
    });
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileNav.classList.contains('is-open')) {
        closeMenu();
        hamburger.focus();
      }
    });
  }

  /* ---------- SCROLL REVEAL ---------- */
  var revealEls = document.querySelectorAll('.scroll-reveal');
  if (revealEls.length && 'IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { obs.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- SMOOTH SCROLL ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = this.getAttribute('href');
      if (!id || id === '#') return;
      var target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ---------- STAT COUNTER ---------- */
  var statEls = document.querySelectorAll('[data-count]');
  if (statEls.length && 'IntersectionObserver' in window) {
    var countObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          countObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    statEls.forEach(function (el) { countObs.observe(el); });
  }
  function animateCount(el) {
    var target = parseFloat(el.dataset.count);
    var suffix = el.dataset.suffix || '';
    var prefix = el.dataset.prefix || '';
    var duration = 1800;
    var start = performance.now();
    function tick(now) {
      var p = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var value = Math.round(eased * target);
      el.textContent = prefix + value + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

})();
