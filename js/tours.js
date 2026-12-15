/* =====================================================================
   Elisse Tours - tour cards, the Tours page, and the tour detail page.
   Data comes from js/tours-data.js
   ===================================================================== */
(function () {
  var E = window.ELISSE, esc = E.esc;
  var all = window.ELISSE_TOURS || [];
  var PLACEHOLDER = 'images/placeholder.svg';

  // Tours the public may see: published, and inside the promo dates (expired promos hide by themselves)
  function isLive(t) {
    var today = E.phToday();
    return t.status === 'published' &&
      (!t.promoStart || t.promoStart <= today) &&
      (!t.promoEnd || t.promoEnd >= today);
  }
  var live = all.filter(isLive);
  E.liveTours = live;

  function priceOf(t) { return (t.promoPrice != null && t.promoPrice < t.price) ? t.promoPrice : t.price; }

  function card(t) {
    var url = 'tour.html?slug=' + encodeURIComponent(t.slug);
    var badges = (t.newRoute ? '<span class="badge-tour new-route">New Route</span>' : '') + (t.hotDeal ? '<span class="badge-tour">Hot Deal</span>' : '');
    var promo = priceOf(t) < t.price;
    return '<article class="tour-card">' +
      '<a class="tour-card-img" href="' + url + '" tabindex="-1" aria-hidden="true"><img src="' + esc(t.image || PLACEHOLDER) + '" alt="" width="600" height="400" loading="lazy" />' +
        (badges ? '<span class="tour-badges">' + badges + '</span>' : '') + '</a>' +
      '<div class="tour-card-body"><h3><a href="' + url + '">' + esc(t.title) + '</a></h3>' +
        '<div class="tour-meta">' + (t.duration ? '<span><i class="bi bi-clock-fill"></i> ' + esc(t.duration) + '</span>' : '') +
        '<span><i class="bi bi-airplane-fill"></i> From ' + esc(t.departure) + '</span></div>' +
        '<div class="tour-price"><small>Starting price per person</small><span class="amount">' + E.money(priceOf(t)) + '</span>' +
        (promo ? ' <s>' + E.money(t.price) + '</s>' : '') + '</div>' +
        '<a class="btn btn-brand" href="' + url + '">See Details</a></div></article>';
  }
  E.tourCard = card;

  function grid(list) {
    return '<div class="row g-4">' + list.map(function (t) { return '<div class="col-md-6 col-lg-4">' + card(t) + '</div>'; }).join('') + '</div>';
  }

  // ---------- home page: featured tours and promos ----------
  var featuredBox = document.getElementById('featuredTours');
  if (featuredBox) {
    var featured = live.filter(function (t) { return t.featured; }).slice(0, 6);
    featuredBox.innerHTML = grid(featured);
    if (!featured.length) { featuredBox.closest('section').hidden = true; }

    var ids = featured.map(function (t) { return t.slug; });
    var promos = live.filter(function (t) { return (priceOf(t) < t.price || t.hotDeal) && ids.indexOf(t.slug) < 0; }).slice(0, 3);
    var promoBox = document.getElementById('promoTours');
    if (promoBox) {
      promoBox.innerHTML = grid(promos);
      if (!promos.length) { promoBox.closest('section').hidden = true; }
    }
    // number the section labels in the order they appear: "01 / FEATURED TOURS"
    var n = 0;
    document.querySelectorAll('[data-eyebrow]').forEach(function (el) {
      if (el.closest('section').hidden) { return; }
      n += 1; el.textContent = (n < 10 ? '0' : '') + n + ' / ' + el.getAttribute('data-eyebrow').toUpperCase();
    });
  }

  // ---------- Tours page: filter by category and departure city ----------
  var listBox = document.getElementById('tourList');
  if (listBox) {
    var params = new URLSearchParams(location.search);
    var cat = params.get('cat') || '';
    var dep = params.get('from') || '';
    var chips = document.getElementById('catChips');
    var depSel = document.getElementById('depFilter');
    var heading = document.getElementById('catTitle');
    var desc = document.getElementById('catDesc');

    function url(c, d) { var q = []; if (c) { q.push('cat=' + c); } if (d) { q.push('from=' + d); } return 'tours.html' + (q.length ? '?' + q.join('&') : ''); }

    chips.innerHTML = '<a class="chip' + (!cat ? ' on' : '') + '" href="' + url('', dep) + '">All tours</a>' +
      E.categories.map(function (x) { return '<a class="chip' + (cat === x.slug ? ' on' : '') + '" href="' + url(x.slug, dep) + '">' + esc(x.name) + '</a>'; }).join('');

    var current = E.categories.filter(function (x) { return x.slug === cat; })[0];
    heading.textContent = current ? current.name : 'All Tours';
    desc.textContent = current ? current.desc : 'Pick a trip, or choose a type of tour above.';
    document.title = (current ? current.name : 'Tours') + ' | ' + E.company.name;

    depSel.value = dep;
    depSel.addEventListener('change', function () { location.href = url(cat, depSel.value); });

    var shown = live.filter(function (t) { return (!cat || t.category === cat) && (!dep || t.departure === dep); });
    if (shown.length) {
      listBox.innerHTML = grid(shown);
    } else {
      listBox.innerHTML = '<div class="empty-box"><h2>No tours listed here yet</h2><p>New trips are added often. Tell us where you want to go and we will make a quote for you.</p>' +
        '<a class="btn btn-cta btn-lg" href="contact.html"><i class="bi bi-chat-text-fill"></i> Get a Quote</a></div>';
    }
  }

  // ---------- tour detail page ----------
  var detail = document.getElementById('tourDetail');
  if (detail) {
    var slug = new URLSearchParams(location.search).get('slug');
    var t = live.filter(function (x) { return x.slug === slug; })[0];
    if (!t) {
      detail.innerHTML = '<div class="container section"><div class="empty-box"><h1>We could not find that tour</h1><p>It may have ended, or the link may be old. See all our tours, or send us a message and we will help.</p>' +
        '<a class="btn btn-brand btn-lg" href="tours.html">See All Tours</a></div></div>';
    } else {
      var cat = E.categories.filter(function (x) { return x.slug === t.category; })[0];
      var today = E.phToday();
      var dates = (t.dates || []).filter(function (d) { return d.date >= today; }).sort(function (a, b) { return a.date < b.date ? -1 : 1; });
      var imgs = [t.image].concat(t.images || []).filter(Boolean);
      if (!imgs.length) { imgs = [PLACEHOLDER]; }
      var promo = priceOf(t) < t.price;
      var chatText = 'Hello Elisse Tours, I am asking about ' + t.title + '.';

      document.title = t.title + ' | ' + E.company.name;
      var md = document.querySelector('meta[name="description"]');
      if (md) { md.setAttribute('content', t.title + (t.duration ? ' (' + t.duration + ')' : '') + ' from ' + t.departure + ', starting at ' + E.money(priceOf(t)) + ' per person. ' + E.company.name + '.'); }
      window.ELISSE_CHAT_TEXT = chatText; E.setChatText(chatText);

      var badges = (t.newRoute ? '<span class="badge-tour new-route">New Route</span> ' : '') + (t.hotDeal ? '<span class="badge-tour">Hot Deal</span>' : '');

      var gallery = '<div class="gallery-main"><img id="mainPhoto" src="' + esc(imgs[0]) + '" alt="' + esc(t.title) + '" width="1200" height="800" /></div>' +
        (imgs.length > 1 ? '<div class="gallery-thumbs">' + imgs.map(function (src, i) {
          return '<button type="button" class="thumb' + (i === 0 ? ' on' : '') + '" data-src="' + esc(src) + '" aria-label="Show picture ' + (i + 1) + '"><img src="' + esc(src) + '" alt="" width="160" height="107" loading="lazy" /></button>';
        }).join('') + '</div>' : '');

      var dateRows = dates.length
        ? '<div class="table-wrap"><table class="plain-table"><thead><tr><th scope="col">Travel date</th><th scope="col">Extra charge per person</th><th scope="col"><span class="visually-hidden">Choose</span></th></tr></thead><tbody>' +
          dates.map(function (d) {
            return '<tr><td>' + esc(E.prettyDate(d.date)) + '</td><td>' + (d.surcharge ? '+ ' + E.money(d.surcharge) + (d.note ? ' <small>(' + esc(d.note) + ')</small>' : '') : 'None') + '</td>' +
              '<td><button type="button" class="btn btn-outline-brand pick-date" data-date="' + esc(E.prettyDate(d.date)) + '">Choose this date</button></td></tr>';
          }).join('') + '</tbody></table></div>'
        : '<p>Message us for the next available travel dates.</p>';

      var itinerary = (t.itinerary || []).map(function (d) {
        return '<li class="day"><span class="day-num" aria-hidden="true">' + esc(d.day) + '</span><div><h3>Day ' + esc(d.day) + (d.title ? ': ' + esc(d.title) : '') + '</h3>' +
          (d.activities ? '<p>' + esc(d.activities) + '</p>' : '') + (d.meals ? '<p class="meals"><i class="bi bi-cup-hot-fill"></i> Meals: ' + esc(d.meals) + '</p>' : '') + '</div></li>';
      }).join('');

      function list(items, icon) { return '<ul class="check-list">' + items.map(function (x) { return '<li><i class="bi ' + icon + '" aria-hidden="true"></i> ' + esc(x) + '</li>'; }).join('') + '</ul>'; }

      var days = t.fullPaymentDaysBefore || 45;
      var cond = t.conditions || 'A non-refundable deposit is needed to confirm your booking. Full payment is due ' + days + ' days before departure.';

      detail.innerHTML =
        '<section class="page-banner"><div class="container"><nav aria-label="You are here" class="crumbs"><a href="index.html">Home</a> / <a href="tours.html' + (cat ? '?cat=' + cat.slug : '') + '">' + esc(cat ? cat.name : 'Tours') + '</a></nav>' +
          '<h1>' + esc(t.title) + '</h1>' +
          '<p class="banner-meta">' + (badges ? badges + ' ' : '') + (t.duration ? '<span><i class="bi bi-clock-fill"></i> ' + esc(t.duration) + '</span> ' : '') +
          '<span><i class="bi bi-airplane-fill"></i> From ' + esc(t.departure) + '</span>' + (t.airline ? ' <span><i class="bi bi-airplane-engines-fill"></i> ' + esc(t.airline) + '</span>' : '') + '</p></div></section>' +
        '<section class="section"><div class="container"><div class="row g-5">' +
          '<div class="col-lg-7">' + gallery +
            (t.description ? '<h2 class="h3 mt-4">About this tour</h2><p>' + esc(t.description) + '</p>' : '') +
            '<h2 class="h3 mt-5">Available travel dates</h2>' + dateRows +
            (t.surchargeNotes ? '<p class="note-box"><i class="bi bi-info-circle-fill"></i> ' + esc(t.surchargeNotes) + '</p>' : '') +
            (itinerary ? '<h2 class="h3 mt-5">Day-by-day itinerary</h2><ol class="itinerary">' + itinerary + '</ol>' : '') +
            '<div class="row g-4 mt-2"><div class="col-md-6"><h2 class="h3">Included</h2>' + list(t.inclusions || [], 'bi-check-circle-fill ok') + '</div>' +
            '<div class="col-md-6"><h2 class="h3">Not included</h2>' + list(t.exclusions || [], 'bi-x-circle-fill no') + '</div></div>' +
            '<h2 class="h3 mt-5">Booking conditions</h2><p>' + esc(cond) + '</p>' +
            (t.deposit ? '<p><strong>Deposit:</strong> ' + E.money(t.deposit) + ' per person (non-refundable).</p>' : '') +
          '</div>' +
          '<div class="col-lg-5"><aside class="book-box">' +
            '<p class="from">Starting price per person</p><p class="big-price">' + E.money(priceOf(t)) + (promo ? ' <s>' + E.money(t.price) + '</s>' : '') + '</p>' +
            '<h2 class="h4">Ask about this tour</h2>' +
            '<form id="tourForm" data-inquiry data-to="' + esc(E.contact.email) + '" data-source="Tour" novalidate>' +
              '<div class="mb-3"><label class="form-label" for="f-name">Your name</label><input class="form-control" id="f-name" name="name" autocomplete="name" /><span class="field-error" data-error-for="name"></span></div>' +
              '<div class="mb-3"><label class="form-label" for="f-phone">Phone number</label><input class="form-control" id="f-phone" name="phone" type="tel" autocomplete="tel" /><span class="field-error" data-error-for="phone"></span></div>' +
              '<div class="mb-3"><label class="form-label" for="f-email">Email (optional)</label><input class="form-control" id="f-email" name="email" type="email" autocomplete="email" /><span class="field-error" data-error-for="email"></span></div>' +
              '<div class="mb-3"><label class="form-label" for="f-dates">Travel date</label><input class="form-control" id="f-dates" name="dates" placeholder="Example: March 12, 2027" /></div>' +
              '<div class="mb-3"><label class="form-label" for="f-travelers">How many travelers?</label><input class="form-control" id="f-travelers" name="travelers" type="number" min="1" inputmode="numeric" /></div>' +
              '<input type="text" name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true" />' +
              '<div class="form-actions"><button type="submit" class="btn btn-cta btn-lg"><i class="bi bi-send-fill"></i> Send Inquiry</button>' +
              '<button type="button" class="btn btn-whatsapp btn-lg" data-send="whatsapp"><i class="bi bi-whatsapp"></i> Send by WhatsApp</button></div>' +
              '<div class="form-result" role="status" aria-live="polite"></div>' +
            '</form>' +
            '<p class="or-line">Or <a href="tel:' + E.digits(E.contact.phone1) + '"><strong>call ' + esc(E.contact.phone1) + '</strong></a> or <a href="' + E.viberLink + '"><strong>message us on Viber</strong></a>.</p>' +
          '</aside></div>' +
        '</div></div></section>';

      var form = document.getElementById('tourForm');
      form.setAttribute('data-extra', JSON.stringify({ Tour: t.title, 'Tour page': location.href.split('#')[0] }));

      detail.addEventListener('click', function (ev) {
        var th = ev.target.closest('.thumb');
        if (th) {
          document.getElementById('mainPhoto').src = th.getAttribute('data-src');
          detail.querySelectorAll('.thumb').forEach(function (b) { b.classList.remove('on'); });
          th.classList.add('on');
        }
        var pick = ev.target.closest('.pick-date');
        if (pick) {
          document.getElementById('f-dates').value = pick.getAttribute('data-date');
          document.getElementById('f-name').focus();
        }
      });
    }
  }
})();
