/* =====================================================================
   Elisse Tours - fills in lists on pages from js/config.js:
   services, team, awards, clients, testimonials, gallery, news, FAQ, visa.
   ===================================================================== */
(function () {
  var E = window.ELISSE, esc = E.esc;
  function $(id) { return document.getElementById(id); }
  function hideSection(el) { var s = el.closest('section'); if (s) { s.hidden = true; } }
  function initials(name) { return name.split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase(); }

  // ---------- services: tiles on the home page ----------
  var tiles = $('serviceTiles');
  if (tiles) {
    tiles.innerHTML = '<div class="row g-3">' + E.services.map(function (s) {
      return '<div class="col-md-6 col-lg-3"><a class="service-tile" href="' + esc(s.page || ('services.html#' + s.slug)) + '"><i class="bi ' + esc(s.icon) + '" aria-hidden="true"></i><div><h3>' +
        esc(s.title) + '</h3><p>' + esc(s.short) + '</p></div></a></div>';
    }).join('') + '</div>';
  }

  // ---------- services page ----------
  var sl = $('serviceList');
  if (sl) {
    sl.innerHTML = E.services.map(function (s) {
      return '<article class="service-row" id="' + esc(s.slug) + '"><div class="service-icon" aria-hidden="true"><i class="bi ' + esc(s.icon) + '"></i></div><div>' +
        '<h2 class="h3">' + esc(s.title) + '</h2><p>' + esc(s.long) + '</p>' +
        '<a class="btn btn-brand" href="' + (s.page ? esc(s.page) : 'contact.html?service=' + encodeURIComponent(s.title)) + '">' + (s.page ? 'See visa help' : 'Ask about this') + '</a></div></article>';
    }).join('');
  }

  // ---------- testimonials (home and clients page) ----------
  document.querySelectorAll('[data-testimonials]').forEach(function (box) {
    var list = (E.testimonials || []).slice(0, Number(box.getAttribute('data-testimonials')) || 99);
    if (!list.length) { hideSection(box); return; }
    box.innerHTML = '<div class="row g-4">' + list.map(function (t) {
      return '<div class="col-md-6 col-lg-4"><blockquote class="testimonial"><p>\u201C' + esc(t.text) + '\u201D</p><footer>' + esc(t.name) + (t.company ? ', ' + esc(t.company) : '') + '</footer></blockquote></div>';
    }).join('') + '</div>';
  });

  // ---------- team (About > Meet the Team): cards in rows of three, a last row of two is wider ----------
  var team = $('teamGrid');
  if (team) {
    var n = E.team.length, rest = n % 3;
    team.innerHTML = E.team.map(function (p, i) {
      var span = 'span-2';
      if (rest === 2 && i >= n - 2) { span = 'span-3'; }
      if (rest === 1 && i === n - 1) { span = 'span-6'; }
      return '<article class="ab-card ' + span + '">' +
        (p.photo ? '<img class="ab-photo" src="' + esc(p.photo) + '" alt="' + esc(p.name) + '" width="80" height="80" loading="lazy" />' : '') +
        '<p class="ab-label' + (i % 3 === 1 ? ' ab-label--brick' : '') + '">Elisse team</p>' +
        '<h2>' + esc(p.name) + '</h2><p>' + esc(p.role) + '</p></article>';
    }).join('');
  }

  // ---------- awards (About > Awards & Accreditations) ----------
  var awards = $('awardGrid');
  if (awards) {
    var list = E.awards || [], html = '';
    list.filter(function (a) { return a.type !== 'Accreditation'; }).forEach(function (a) {
      html += '<article class="ab-card">' + (a.image ? '<img class="ab-logo" src="' + esc(a.image) + '" alt="' + esc(a.title) + '" loading="lazy" />' : '') +
        '<p class="ab-label' + (a.type === 'Award' && a.label !== 'Recognition' ? ' ab-label--brick' : '') + '">' + (a.year ? esc(a.year) + ' / ' : '') + esc(a.label || a.type) + '</p>' +
        '<h2>' + esc(a.title) + '</h2>' + (a.by ? '<p>' + esc(a.by) + '</p>' : '') + '</article>';
    });
    list.filter(function (a) { return a.type === 'Accreditation'; }).forEach(function (a) {
      html += '<article class="ab-card">' + (a.image ? '<img class="ab-logo" src="' + esc(a.image) + '" alt="' + esc(a.title) + '" loading="lazy" />' : '') +
        '<p class="ab-label">Accreditation</p><h2>' + esc(a.title) + '</h2>' + (a.by ? '<p>' + esc(a.by) + '</p>' : '') + '</article>';
    });
    var partners = E.partners || [];
    html += '<article class="ab-card"><p class="ab-label ab-label--brick">Partners</p><h2>Travel partners</h2>' +
      (partners.length
        ? '<div class="ab-partner-logos">' + partners.map(function (x) { return x.logo ? '<img src="' + esc(x.logo) + '" alt="' + esc(x.name) + '" loading="lazy" />' : '<span>' + esc(x.name) + '</span>'; }).join('') + '</div>'
        : '<p>Our approved partner logos will be shown here soon.</p>') + '</article>';
    awards.innerHTML = html;
  }

  // ---------- clients ----------
  var clients = $('clientGrid');
  if (clients) {
    clients.innerHTML = '<div class="row g-3">' + E.clients.map(function (c) {
      return '<div class="col-sm-6 col-lg-4"><div class="client">' +
        (c.logo ? '<img src="' + esc(c.logo) + '" alt="' + esc(c.name) + '" loading="lazy" />' : '<i class="bi bi-building-fill" aria-hidden="true"></i>') +
        '<span>' + esc(c.name) + '</span></div></div>';
    }).join('') + '</div>';
  }

  // ---------- gallery ----------
  var gal = $('galleryGrid');
  if (gal) {
    if (E.gallery.length) {
      gal.innerHTML = '<div class="row g-3">' + E.gallery.map(function (g) {
        return '<div class="col-6 col-lg-4"><figure class="photo"><img src="' + esc(g.src) + '" alt="' + esc(g.title || 'Travel photo') + '" loading="lazy" />' + (g.title ? '<figcaption>' + esc(g.title) + '</figcaption>' : '') + '</figure></div>';
      }).join('') + '</div>';
    } else {
      gal.innerHTML = '<div class="empty-box"><h2>Photos are coming soon</h2><p>We are getting our best travel photos ready. In the meantime, see our tours or send us a message.</p><a class="btn btn-brand btn-lg" href="tours.html">See Our Tours</a></div>';
    }
  }

  // ---------- news and travel tips ----------
  var posts = $('postList');
  if (posts) {
    if (E.posts.length) {
      posts.innerHTML = '<div class="row g-4">' + E.posts.map(function (p) {
        return '<div class="col-md-6"><article class="post">' + (p.image ? '<img src="' + esc(p.image) + '" alt="" loading="lazy" />' : '') +
          '<p class="award-type">' + esc(p.type || 'News') + (p.date ? ' &middot; ' + esc(E.prettyDate(p.date)) : '') + '</p><h2 class="h4">' + esc(p.title) + '</h2><p>' + esc(p.text) + '</p></article></div>';
      }).join('') + '</div>';
    } else {
      posts.innerHTML = '<div class="empty-box"><h2>No news yet</h2><p>Check back soon for travel tips and updates.</p></div>';
    }
  }

  // ---------- FAQ ----------
  var faq = $('faqList');
  if (faq) {
    faq.innerHTML = E.faqs.map(function (f, i) {
      return '<details class="acc"' + (i === 0 ? ' open' : '') + '><summary>' + esc(f.q) + '</summary><div class="acc-body"><p>' + esc(f.a) + '</p></div></details>';
    }).join('');
  }

  // ---------- visa ----------
  var visa = $('visaList');
  if (visa) {
    var V = E.visa;
    function reqs(country) { return (V.overrides && V.overrides[country]) || V.generic; }
    visa.innerHTML = V.countries.map(function (c) {
      return '<details class="acc" data-country="' + esc(c.toLowerCase()) + '"><summary>' + esc(c) + '</summary><div class="acc-body">' +
        '<p class="acc-note">Requirements can change. We will confirm the latest list for you.</p>' +
        '<ul class="check-list">' + reqs(c).map(function (r) { return '<li><i class="bi bi-check-circle-fill ok" aria-hidden="true"></i> ' + esc(r) + '</li>'; }).join('') + '</ul>' +
        '<button type="button" class="btn btn-brand ask-visa" data-country="' + esc(c) + '"><i class="bi bi-chat-text-fill"></i> Ask about a ' + esc(c) + ' visa</button></div></details>';
    }).join('');

    var sel = $('visaCountry');
    sel.innerHTML = '<option value="">Choose a country</option>' + V.countries.map(function (c) { return '<option>' + esc(c) + '</option>'; }).join('');

    var search = $('visaSearch'), none = $('visaNone');
    search.addEventListener('input', function () {
      var q = search.value.trim().toLowerCase(), count = 0;
      visa.querySelectorAll('details').forEach(function (d) {
        var hit = !q || d.getAttribute('data-country').indexOf(q) > -1;
        d.hidden = !hit; if (hit) { count++; }
      });
      none.hidden = count > 0;
    });
    visa.addEventListener('click', function (ev) {
      var b = ev.target.closest('.ask-visa');
      if (!b) { return; }
      sel.value = b.getAttribute('data-country');
      document.getElementById('visaForm').scrollIntoView({ behavior: 'smooth', block: 'start' });
      document.getElementById('f-name').focus({ preventScroll: true });
    });
  }

  // ---------- contact page: prefill the service from ?service=... ----------
  var svcSel = $('f-service');
  if (svcSel) {
    svcSel.innerHTML = '<option value="">Choose one (optional)</option>' + E.services.map(function (s) { return '<option>' + esc(s.title) + '</option>'; }).join('') + '<option>Tour package</option><option>Other</option>';
    var want = new URLSearchParams(location.search).get('service');
    if (want) { svcSel.value = want; }
  }
  document.querySelectorAll('[data-map]').forEach(function (frame) {
    var q = E.contact[frame.getAttribute('data-map')];
    frame.src = 'https://www.google.com/maps?q=' + encodeURIComponent(q) + '&output=embed';
  });
  // simple fill-ins from config.js: text, phone links, email links, Viber and WhatsApp links
  function lookup(path) { var v = E; path.split('.').forEach(function (k) { v = v && v[k]; }); return v; }
  document.querySelectorAll('[data-fill]').forEach(function (el) { el.textContent = lookup(el.getAttribute('data-fill')) || ''; });
  document.querySelectorAll('[data-tel]').forEach(function (el) { el.href = 'tel:' + E.digits(lookup(el.getAttribute('data-tel'))); });
  document.querySelectorAll('[data-mail]').forEach(function (el) { el.href = 'mailto:' + lookup(el.getAttribute('data-mail')); });
  document.querySelectorAll('[data-viber]').forEach(function (el) { el.href = E.viberLink; });
  document.querySelectorAll('[data-whatsapp]').forEach(function (el) { el.href = E.whatsappLink(''); });
})();
