/* Floating contact button: shown after the hero, hidden once the contact
   section is on screen so it never covers the main call to action. */
(function () {
  'use strict';
  var fab = document.getElementById('fab');
  if (!fab) { return; }
  var contact = document.getElementById('contact');
  var ticking = false;

  function update() {
    ticking = false;
    var past = window.scrollY > window.innerHeight * 0.7;
    var atContact = false;
    if (contact) {
      var r = contact.getBoundingClientRect();
      atContact = r.top < window.innerHeight * 0.85;
    }
    fab.classList.toggle('is-visible', past && !atContact);
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('resize', update);
  update();

  /* Open a folded block when a link or the command palette targets something inside it. */
  function openFor(hash) {
    if (!hash || hash.length < 2) { return; }
    var el = null;
    try { el = document.querySelector(hash); } catch (e) { return; }
    while (el) {
      if (el.tagName === 'DETAILS') { el.open = true; }
      el = el.parentElement;
    }
  }
  window.addEventListener('hashchange', function () { openFor(window.location.hash); });
  openFor(window.location.hash);
})();
