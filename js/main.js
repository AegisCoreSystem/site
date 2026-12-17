// AegisCore System — site interactions
(function () {
  'use strict';

  // ---- Mobile menu ----
  var toggle = document.querySelector('.nav-toggle');
  var links = document.getElementById('nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
      }
    });
  }

  // ---- Copy email (contact page) ----
  var copyBtn = document.getElementById('copy-email');
  var copyStatus = document.getElementById('copy-status');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var email = copyBtn.getAttribute('data-email');
      var done = function () { if (copyStatus) copyStatus.textContent = 'Copied ' + email + ' to clipboard.'; };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done, function () {
          if (copyStatus) copyStatus.textContent = 'Copy failed — the address is ' + email + '.';
        });
      } else {
        if (copyStatus) copyStatus.textContent = 'The address is ' + email + '.';
      }
    });
  }

  // ---- Reveal on scroll ----
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  // ---- Sample project (200 MW reference design) ----
  // Figures from the AegisCore 200 MW AI Data Center Reference Blueprint.
  var SCALES = {
    du:     { it: '7.2 MW', pods: '3',  racks: '48',    dus: '1',  facility: 'shared with module', site: 'part of a module' },
    module: { it: '84 MW',  pods: '35', racks: '560',   dus: '12', facility: '100 MW',    site: 'about 204,000 ft² building' },
    campus: { it: '168 MW', pods: '70', racks: '1,120', dus: '24', facility: '200 MW',    site: 'about 31 acres' }
  };
  var picker = document.getElementById('scale-picker');
  if (picker) {
    var set = function (id, text) { var el = document.getElementById(id); if (el) el.textContent = text; };
    picker.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-scale]');
      if (!btn) return;
      var s = SCALES[btn.getAttribute('data-scale')];
      if (!s) return;
      picker.querySelectorAll('button').forEach(function (b) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      set('out-it', s.it);
      set('out-pods', s.pods);
      set('out-racks', s.racks);
      set('out-dus', s.dus);
      set('out-facility', s.facility);
      set('out-site', s.site);
    });
  }

  // ---- Footer year ----
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
