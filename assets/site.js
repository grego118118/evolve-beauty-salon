(function () {
  function pagePath() {
    try {
      return (window.location && window.location.pathname) || '/';
    } catch (err) {
      return '/';
    }
  }

  function cleanText(value) {
    if (value && value.cloneNode) {
      var clone = value.cloneNode(true);
      var breaks = clone.querySelectorAll('br');
      for (var i = 0; i < breaks.length; i++) breaks[i].replaceWith(' ');
      value = clone.textContent;
    }
    return (value || '').replace(/\s+/g, ' ').trim();
  }

  function clickSection(anchor) {
    if (anchor.closest && anchor.closest('#mobile-menu')) return 'mobile-menu';
    var region = anchor.closest ? anchor.closest('section, nav, footer') : null;
    var place = '';
    if (region) {
      if (region.id) place = region.id;
      else if (region.tagName === 'NAV') place = 'nav';
      else if (region.tagName === 'FOOTER') place = 'footer';
    }
    var headings = (region || document.body).querySelectorAll('h1, h2, h3');
    var heading = '';
    for (var i = 0; i < headings.length; i++) {
      if (anchor.compareDocumentPosition(headings[i]) & Node.DOCUMENT_POSITION_PRECEDING) {
        heading = cleanText(headings[i]);
      }
    }
    if (place && heading) return place + ' - ' + heading;
    return heading || place || cleanText(anchor.textContent) || 'page';
  }

  function buttonLocation(anchor) {
    var named = anchor.getAttribute('data-book-location');
    if (named) return named;
    if (anchor.id === 'float-book') return 'sticky';
    return clickSection(anchor);
  }

  document.addEventListener('click', function (event) {
    var link = event.target && event.target.closest ? event.target.closest('a') : null;
    if (!link) return;
    var href = link.getAttribute('href') || '';
    var isBook = href.indexOf('evolvebeautylounge.glossgenius.com') !== -1;
    var isPhone = href.indexOf('tel:') === 0;
    if (!isBook && !isPhone) return;
    try {
      if (typeof window.gtag !== 'function') return;
      if (isBook) {
        window.gtag('event', 'book_click', {
          page_path: pagePath(),
          button_location: buttonLocation(link)
        });
      } else {
        window.gtag('event', 'phone_click', { section: clickSection(link) });
      }
    } catch (err) {}
  });

  function hideLoader() {
    var loader = document.getElementById('loader');
    if (loader) loader.classList.add('hide');
  }
  if (document.getElementById('loader')) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () { setTimeout(hideLoader, 200); });
    } else {
      setTimeout(hideLoader, 200);
    }
  }

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.fade-in').forEach(function (el) { observer.observe(el); });
  } else {
    document.querySelectorAll('.fade-in').forEach(function (el) { el.classList.add('visible'); });
  }

  var btn = document.getElementById('menu-btn');
  var menu = document.getElementById('mobile-menu');
  var iconOpen = document.getElementById('icon-open');
  var iconClose = document.getElementById('icon-close');

  function setMenu(open) {
    if (!menu || !btn) return;
    menu.classList.toggle('hidden', !open);
    if (iconOpen) iconOpen.classList.toggle('hidden', open);
    if (iconClose) iconClose.classList.toggle('hidden', !open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.classList.toggle('menu-open', open);
  }

  if (btn && menu) {
    btn.addEventListener('click', function () {
      setMenu(menu.classList.contains('hidden'));
    });
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setMenu(false);
    });
    window.addEventListener('resize', function () {
      if (window.matchMedia('(min-width: 1100px)').matches) setMenu(false);
    });
  }

  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxClose = document.getElementById('lightbox-close');

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (lightbox && lightboxImg && lightboxClose) {
    document.querySelectorAll('.gallery-img').forEach(function (div) {
      div.addEventListener('click', function () {
        var img = div.querySelector('img');
        if (!img) return;
        lightboxImg.src = img.currentSrc || img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeLightbox();
    });
  }
})();
