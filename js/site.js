/* =====================================================================
   Elisse Tours - shared parts of every page:
   top bar, header menu, footer, floating chat button, hero video.
   All words come from js/config.js.
   ===================================================================== */
(function () {
  var E = window.ELISSE;

  // ---------- small helpers (also used by the other scripts) ----------
  E.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  E.digits = function (p) { return String(p || '').replace(/[^0-9+]/g, ''); };
  E.money = function (n) { return '\u20B1' + Number(n).toLocaleString('en-PH', { maximumFractionDigits: 0 }); };
  E.phToday = function () { return new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(0, 10); };   // today in the Philippines, as 2027-03-12
  E.prettyDate = function (iso) {
    var d = new Date(iso + 'T00:00:00');
    return d.toLocaleDateString('en-PH', { year: 'numeric', month: 'long', day: 'numeric' });
  };
  E.whatsappLink = function (text) { return 'https://wa.me/' + E.contact.chatNumber + (text ? '?text=' + encodeURIComponent(text) : ''); };
  E.viberLink = 'viber://chat?number=%2B' + E.contact.chatNumber;

  var esc = E.esc, c = E.contact, s = E.social;
  var page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  // ---------- menu pieces ----------
  function card(title, items) {
    return '<div class="dropdown-menu menu-card">' +
      '<div class="menu-head"><span class="menu-title">' + esc(title) + '</span>' +
      '<button type="button" class="menu-close" aria-label="Close this menu"><i class="bi bi-x-lg" aria-hidden="true"></i></button></div>' +
      items.map(function (i) {
        return '<a class="dropdown-item" href="' + esc(i.href) + '">' + esc(i.label) + ' <i class="bi bi-arrow-up-right" aria-hidden="true"></i></a>';
      }).join('') + '</div>';
  }
  function drop(label, items, isActive) {
    return '<li class="nav-item dropdown"><a class="nav-link dropdown-toggle' + (isActive ? ' active' : '') + '" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">' +
      esc(label) + '</a>' + card(label, items) + '</li>';
  }

  var aboutItems = [
    { label: 'Our Story', href: 'about.html' },
    { label: 'Mission & Vision', href: 'mission-vision.html' },
    { label: 'Awards & Accreditations', href: 'awards.html' },
    { label: 'Meet the Team', href: 'team.html' }
  ];
  var serviceItems = E.services.map(function (x) { return { label: x.menu || x.title, href: x.page || ('services.html#' + x.slug) }; });
  var tourItems = E.categories.map(function (x) { return { label: x.name, href: 'tours.html?cat=' + x.slug }; });

  var isAbout = document.body.classList.contains('about-page');   // the About pages use a lighter header and a slim footer
  var logo = E.company.logo
    ? '<img src="' + esc(E.company.logo) + '" alt="' + esc(E.company.name) + '" />'
    : (isAbout ? '<span class="brand-stack"><b>Elisse</b><small>Travel &amp; Tour Services</small></span>' : '<span class="brand-word">Elisse Travel &amp; Tours</span>');

  var headerHtml =
    '<div class="topbar"><div class="container">' +
      '<div class="tb-group"><a href="tel:' + E.digits(c.phone1) + '"><i class="bi bi-telephone-fill"></i> Call Us: ' + esc(c.phone1) + '</a>' +
      '<a href="tel:' + E.digits(c.phone2) + '" class="d-none d-md-inline">' + esc(c.phone2) + '</a></div>' +
      '<div class="tb-group"><a class="tb-email" href="mailto:' + esc(c.email) + '"><i class="bi bi-envelope-fill"></i> ' + esc(c.email) + '</a></div>' +
    '</div></div>' +
    '<header class="site-header"><nav class="navbar navbar-expand-xl main-nav" aria-label="Main menu"><div class="container">' +
      '<a class="navbar-brand" href="index.html" aria-label="' + esc(E.company.name) + ' - home">' + logo + '</a>' +
      '<a class="btn btn-cta quote-mobile" href="contact.html"><i class="bi bi-chat-text-fill"></i> Get a Quote</a>' +
      '<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainMenu" aria-controls="mainMenu" aria-expanded="false" aria-label="Open the menu"><i class="bi bi-list" aria-hidden="true"></i> Menu</button>' +
      '<div class="collapse navbar-collapse" id="mainMenu"><ul class="navbar-nav ms-xl-auto align-items-xl-center">' +
        '<li class="nav-item"><a class="nav-link' + (page === 'index.html' ? ' active' : '') + '" href="index.html">Home</a></li>' +
        drop('About us', aboutItems, ['about.html', 'mission-vision.html', 'awards.html', 'team.html'].indexOf(page) > -1) +
        drop('Services', serviceItems, page === 'services.html' || page === 'visa.html') +
        drop('Tours', tourItems, page === 'tours.html' || page === 'tour.html') +
        '<li class="nav-item"><a class="nav-link' + (page === 'contact.html' ? ' active' : '') + '" href="contact.html">Contact</a></li>' +
        '<li class="nav-item ms-xl-2 nav-quote-desktop"><a class="btn btn-cta" href="contact.html"><i class="bi bi-chat-text-fill"></i> Get a Quote</a></li>' +
      '</ul></div>' +
    '</div></nav></header>';

  var social = '';
  if (s.facebookUrl)  { social += '<li><a href="' + esc(s.facebookUrl) + '" target="_blank" rel="noopener"><i class="bi bi-facebook"></i> ' + esc(s.facebookName) + '</a></li>'; }
  if (s.instagramUrl) { social += '<li><a href="' + esc(s.instagramUrl) + '" target="_blank" rel="noopener"><i class="bi bi-instagram"></i> Instagram</a></li>'; }
  if (s.xUrl)         { social += '<li><a href="' + esc(s.xUrl) + '" target="_blank" rel="noopener"><i class="bi bi-twitter-x"></i> X (Twitter)</a></li>'; }

  var footerHtml =
    '<footer class="site-footer"><div class="container"><div class="row g-4">' +
      '<div class="col-lg-3"><h2>' + esc(E.company.name) + '</h2><p>' + esc(E.company.tagline) + '</p><p>DOT-accredited travel agency since ' + esc(E.company.since) + '.</p></div>' +
      '<div class="col-md-6 col-lg-3"><h2>Explore</h2><ul>' +
        '<li><a href="packages.html">Travel Packages</a></li><li><a href="visa.html">Visa Assistance</a></li>' +
        '<li><a href="corporate.html">Corporate &amp; Group Travel</a></li><li><a href="clients.html">Clients &amp; Testimonials</a></li>' +
        '<li><a href="gallery.html">Photo Gallery</a></li><li><a href="news.html">News &amp; Travel Tips</a></li>' +
        '<li><a href="faq.html">Questions &amp; Answers</a></li></ul></div>' +
      '<div class="col-md-6 col-lg-3"><h2>Our Offices</h2>' +
        '<address><strong>Main Office</strong><br />' + esc(c.mainAddress) + '</address>' +
        '<address class="mt-3"><strong>Branch Office</strong><br />' + esc(c.branchAddress) + '</address></div>' +
      '<div class="col-md-6 col-lg-3"><h2>Call or Write Us</h2><ul>' +
        '<li><a href="tel:' + E.digits(c.phone1) + '"><i class="bi bi-telephone-fill"></i> ' + esc(c.phone1) + '</a></li>' +
        '<li><a href="tel:' + E.digits(c.phone2) + '"><i class="bi bi-telephone-fill"></i> ' + esc(c.phone2) + '</a></li>' +
        '<li><a href="tel:' + E.digits(c.phone3) + '"><i class="bi bi-telephone-fill"></i> ' + esc(c.phone3) + '</a></li>' +
        '<li><a href="mailto:' + esc(c.email) + '"><i class="bi bi-envelope-fill"></i> ' + esc(c.email) + '</a></li></ul>' +
        (social ? '<h2 class="mt-4">Follow Us</h2><ul>' + social + '</ul>' : '') + '</div>' +
    '</div><div class="copyright">&copy; ' + new Date().getFullYear() + ' ' + esc(E.company.name) + '. All rights reserved. ' +
    '<a href="terms-privacy.html">Booking Terms &amp; Privacy Policy</a></div></div></footer>';

  if (isAbout) {
    footerHtml = '<footer class="ab-footer"><div class="container"><span class="ab-footer-name">Elisse Tours &amp; Transport <span aria-hidden="true">/</span> Cavite + Cebu</span>' +
      '<a class="ab-pill ab-pill--teal" href="contact.html">Contact us <i class="bi bi-arrow-up-right" aria-hidden="true"></i></a></div></footer>';
  }

  var chatHtml =
    '<details class="chat-fab"><summary><i class="bi bi-chat-dots-fill" aria-hidden="true"></i> Message Us</summary><div class="chat-panel"><p>Chat with us on:</p>' +
      '<a class="btn btn-viber" href="' + E.viberLink + '"><i class="bi bi-telephone-inbound-fill"></i> Viber</a>' +
      '<a class="btn btn-whatsapp" id="chatWhatsapp" href="' + esc(E.whatsappLink(window.ELISSE_CHAT_TEXT || '')) + '" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> WhatsApp</a>' +
      (c.messengerUrl ? '<a class="btn btn-messenger" href="' + esc(c.messengerUrl) + '" target="_blank" rel="noopener"><i class="bi bi-messenger"></i> Messenger</a>' : '') +
    '</div></details>';

  var h = document.getElementById('site-header'); if (h) { h.outerHTML = headerHtml; }
  var f = document.getElementById('site-footer'); if (f) { f.outerHTML = footerHtml; }
  document.body.insertAdjacentHTML('beforeend', chatHtml);

  // WhatsApp button text can be set later by a page (for example the tour name)
  E.setChatText = function (text) {
    var a = document.getElementById('chatWhatsapp');
    if (a) { a.href = E.whatsappLink(text); }
  };

  // ---------- the small "x" in each menu card ----------
  document.addEventListener('click', function (ev) {
    var btn = ev.target.closest && ev.target.closest('.menu-close');
    if (!btn) { return; }
    var dropdown = btn.closest('.dropdown');
    var toggle = dropdown && dropdown.querySelector('[data-bs-toggle="dropdown"]');
    if (toggle && window.bootstrap) {
      var inst = window.bootstrap.Dropdown.getInstance(toggle);
      if (inst) { inst.hide(); }
      toggle.focus();
    }
  });

  // ---------- hero video: slow and calm, kind to slow connections ----------
  var video = document.getElementById('heroVideo');
  if (video) {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection || {};
    var type = conn.effectiveType || '';
    var verySlow = conn.saveData === true || type === 'slow-2g' || type === '2g';
    if (!reduce && !verySlow) {      // otherwise the picture stays
      var small = window.innerWidth <= 768 || type === '3g';
      video.src = small ? video.getAttribute('data-src-small') : video.getAttribute('data-src');
      video.preload = 'auto';
      var started = video.play();
      if (started && started.catch) { started.catch(function () { /* autoplay blocked: picture stays */ }); }
    }
  }
})();
