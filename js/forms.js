/* =====================================================================
   Elisse Tours - inquiry forms (no server needed).
   Any <form data-inquiry> is handled here:
     - checks the fields and shows friendly messages
     - sends by Formspree if formEndpoint is set in config.js,
       otherwise opens the visitor's email app with the message ready
     - a button with data-send="whatsapp" opens WhatsApp with the message ready
   ===================================================================== */
(function () {
  var E = window.ELISSE;

  function labelFor(form, field) {
    var l = field.id && form.querySelector('label[for="' + field.id + '"]');
    return l ? l.textContent.replace(/\s*\(optional\)\s*/i, '').trim() : field.name;
  }

  function collect(form) {
    var lines = [], data = {};
    var extra = {};
    try { extra = JSON.parse(form.getAttribute('data-extra') || '{}'); } catch (e) { extra = {}; }
    Object.keys(extra).forEach(function (k) { lines.push(k + ': ' + extra[k]); data[k] = extra[k]; });
    form.querySelectorAll('input, select, textarea').forEach(function (f) {
      if (!f.name || f.name === 'website' || f.type === 'submit' || f.type === 'button') { return; }
      var v = (f.value || '').trim();
      if (!v) { return; }
      var label = labelFor(form, f);
      lines.push(label + ': ' + v); data[label] = v;
    });
    return { text: lines.join('\n'), data: data };
  }

  function check(form) {
    var ok = true;
    form.querySelectorAll('[data-error-for]').forEach(function (s) { s.textContent = ''; });
    function fail(name, msg) {
      var s = form.querySelector('[data-error-for="' + name + '"]');
      if (s) { s.textContent = msg; }
      if (ok) { var f = form.querySelector('[name="' + name + '"]'); if (f) { f.focus(); } }
      ok = false;
    }
    var name = form.querySelector('[name="name"]'), phone = form.querySelector('[name="phone"]'), email = form.querySelector('[name="email"]');
    if (name && !name.value.trim()) { fail('name', 'Please type your name.'); }
    var digits = phone ? phone.value.replace(/\D/g, '') : '';
    if (phone && digits.length < 7) { fail('phone', 'Please type a phone number we can call or message.'); }
    if (email && email.value.trim() && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value.trim())) { fail('email', 'Please check your email. It should look like name@example.com'); }
    return ok;
  }

  function show(form, kind, html) {
    var box = form.querySelector('.form-result');
    if (!box) { return; }
    box.className = 'form-result alert ' + (kind === 'ok' ? 'alert-success' : 'alert-danger');
    box.innerHTML = html;
  }

  document.querySelectorAll('form[data-inquiry]').forEach(wire);
  // forms made later by tours.js
  new MutationObserver(function () { document.querySelectorAll('form[data-inquiry]:not([data-wired])').forEach(wire); })
    .observe(document.body, { childList: true, subtree: true });

  function wire(form) {
    if (form.getAttribute('data-wired')) { return; }
    form.setAttribute('data-wired', '1');
    var to = form.getAttribute('data-to') || E.contact.email;
    var source = form.getAttribute('data-source') || 'Website';

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var hp = form.querySelector('[name="website"]');
      if (hp && hp.value) { return; }          // a robot filled the hidden field
      if (!check(form)) { return; }
      var m = collect(form);
      var subject = 'Website inquiry (' + source + ')';
      var body = 'New inquiry from the website\n\n' + m.text;

      if (E.formEndpoint) {
        var payload = Object.assign({ _subject: subject, Source: source }, m.data);
        fetch(E.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(payload) })
          .then(function (r) {
            if (!r.ok) { throw new Error('bad'); }
            form.reset();
            show(form, 'ok', '<i class="bi bi-check-circle-fill"></i> <span>Thank you! We got your message and will reply soon.</span>');
          })
          .catch(function () {
            show(form, 'bad', '<i class="bi bi-exclamation-triangle-fill"></i> <span>Sorry, we could not send your message. Please call us at ' + E.esc(E.contact.phone1) + ' or send it by WhatsApp.</span>');
          });
      } else {
        location.href = 'mailto:' + to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        show(form, 'ok', '<i class="bi bi-check-circle-fill"></i> <span>Your email app should open with your message ready. Press <strong>Send</strong> there. If nothing opens, use the WhatsApp button, or call us at ' + E.esc(E.contact.phone1) + '.</span>');
      }
    });

    form.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-send="whatsapp"]');
      if (!b) { return; }
      if (!check(form)) { return; }
      var m = collect(form);
      window.open(E.whatsappLink('Hello Elisse Tours, I would like to send an inquiry.\n\n' + m.text), '_blank', 'noopener');
    });
  }
})();
