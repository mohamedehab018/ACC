/**
 * main.js — Global UI Interactions
 * 1. Mobile hamburger menu
 * 2. Active navbar link highlighting (multi-page + scroll-spy)
 * 3. Smooth scroll with navbar offset
 * 4. Scroll-reveal animations (IntersectionObserver)
 * 5. Sticky navbar scroll state
 */
(function () {
  var DESKTOP_BREAKPOINT = 768;
  var prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function getNavbarOffset() {
    var navbar = document.querySelector('[data-navbar]');
    if (navbar) {
      return navbar.offsetHeight;
    }
    var raw = getComputedStyle(document.documentElement).getPropertyValue('--navbar-height');
    var parsed = parseInt(raw, 10);
    return Number.isFinite(parsed) ? parsed : 84;
  }

  /* 1. Mobile Hamburger Menu */
  function initMobileMenu() {
    var toggleBtn = document.querySelector('[data-nav-toggle]');
    var navMenu = document.querySelector('[data-nav-menu]');
    if (!toggleBtn || !navMenu) return;

    function setOpen(open) {
      navMenu.classList.toggle('is-open', open);
      toggleBtn.classList.toggle('is-open', open);
      toggleBtn.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('no-scroll', open);
    }

    toggleBtn.addEventListener('click', function () {
      var isOpen = navMenu.classList.contains('is-open');
      setOpen(!isOpen);
    });

    navMenu.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
        setOpen(false);
        toggleBtn.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (!navMenu.classList.contains('is-open')) return;
      if (!navMenu.contains(event.target) && !toggleBtn.contains(event.target)) {
        setOpen(false);
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= DESKTOP_BREAKPOINT && navMenu.classList.contains('is-open')) {
        setOpen(false);
      }
    });
  }

  /* 2. Active Navbar Link Highlighting (Multi-page + Scroll-Spy) */
  function normalizePageName(pathname) {
    var clean = (pathname || '').split('?')[0].split('#')[0];
    var file = clean.substring(clean.lastIndexOf('/') + 1);
    return file === '' ? 'index.html' : file.toLowerCase();
  }

  function initActiveNav() {
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
    if (!navLinks.length) return;

    var currentPage = normalizePageName(window.location.pathname);

    /* Multi-page matching for links pointing to .html pages */
    navLinks.forEach(function (link) {
      var href = link.getAttribute('href') || '';
      if (!href || href.charAt(0) === '#') return;

      try {
        var url = new URL(href, window.location.href);
        if (normalizePageName(url.pathname) === currentPage) {
          link.classList.add('active');
          link.setAttribute('aria-current', 'page');
        }
      } catch (e) {
        /* Ignore malformed hrefs */
      }
    });

    /* Scroll-spy for in-page #section links */
    var sectionLinks = [];
    var sectionMap = new Map();

    navLinks.forEach(function (link) {
      var href = link.getAttribute('href') || '';
      if (href.length <= 1 || href.charAt(0) !== '#') return;
      var target = document.getElementById(href.slice(1));
      if (target) {
        sectionLinks.push(link);
        sectionMap.set(target, link);
      }
    });

    if (!sectionLinks.length || !('IntersectionObserver' in window)) return;

    function setActiveSectionLink(activeLink) {
      sectionLinks.forEach(function (link) {
        var isActive = link === activeLink;
        link.classList.toggle('active', isActive);
        if (isActive) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    var spyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var matchedLink = sectionMap.get(entry.target);
            if (matchedLink) {
              setActiveSectionLink(matchedLink);
            }
          }
        });
      },
      {
        rootMargin: '-30% 0px -60% 0px',
        threshold: 0
      }
    );

    sectionMap.forEach(function (_link, sectionEl) {
      spyObserver.observe(sectionEl);
    });
  }

  /* 3. Smooth Scroll with Sticky Navbar Offset */
  function initSmoothScroll() {
    document.addEventListener('click', function (event) {
      var anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;

      var href = anchor.getAttribute('href');
      if (!href || href === '#' || href === '#!') return;

      var target = document.getElementById(href.slice(1));
      if (!target) return;

      event.preventDefault();
      var offset = getNavbarOffset();
      var targetTop = target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });

      if (window.history && window.history.pushState) {
        window.history.pushState(null, '', href);
      }
    });
  }

  /* 4. Scroll-Reveal Animations */
  function initScrollReveal() {
    var elements = document.querySelectorAll('[data-reveal], .reveal');
    if (!elements.length) return;

    function showElement(el) {
      var delay = el.getAttribute('data-reveal-delay');
      if (delay) {
        el.style.transitionDelay = parseInt(delay, 10) + 'ms';
      }
      el.classList.add('is-visible');
    }

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach(showElement);
      return;
    }

    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          showElement(entry.target);
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    elements.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* 5. Sticky Navbar Scroll State */
  function initNavbarScroll() {
    var navbar = document.querySelector('[data-navbar]');
    if (!navbar) return;

    function updateScrolled() {
      navbar.classList.toggle('is-scrolled', window.scrollY > 10);
    }

    updateScrolled();
    window.addEventListener('scroll', updateScrolled, { passive: true });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initMobileMenu();
    initActiveNav();
    initSmoothScroll();
    initScrollReveal();
    initNavbarScroll();
  });
})();
