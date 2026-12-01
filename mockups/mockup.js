// Mock-up interactions: mobile menu, services image swap, before/after slider, form demo.
(function () {
  var hdr = document.getElementById('hdr');
  var btn = hdr && hdr.querySelector('.menu-btn');
  if (btn) btn.addEventListener('click', function () {
    var open = hdr.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? 'Close' : 'Menu';
  });

  // Services: the photo follows the row you hover or tap
  var rows = document.querySelectorAll('.svc');
  var pics = document.querySelectorAll('.svc-pic img');
  rows.forEach(function (row) {
    var show = function () {
      rows.forEach(function (r) { r.classList.toggle('on', r === row); });
      pics.forEach(function (p) { p.classList.toggle('on', p.dataset.i === row.dataset.i); });
    };
    row.addEventListener('mouseenter', show);
    row.addEventListener('click', show);
  });

  // Before/after slider
  var ba = document.getElementById('ba');
  if (ba) {
    var range = ba.querySelector('.ba-range');
    var set = function () { ba.style.setProperty('--x', range.value + '%'); };
    range.addEventListener('input', set); set();
  }

  // Inquiry form (not connected yet: shows a thank-you only)
  var form = document.getElementById('inquiry');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var status = form.querySelector('.form-status');
    if (!form.checkValidity()) { status.textContent = 'Please add your name, email and a few words about the project.'; return; }
    status.textContent = 'Thank you. In the live site this will reach Elizabeth’s inbox.';
    form.reset();
  });
})();
