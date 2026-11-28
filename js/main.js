(function () {
  var button = document.getElementById('buttonUp');
  if (!button) return;

  function toggleVisible() {
    if (window.scrollY > 200) {
      button.classList.add('is-visible');
    } else {
      button.classList.remove('is-visible');
    }
  }

  window.addEventListener('scroll', toggleVisible, { passive: true });
  toggleVisible();

  document.querySelectorAll('#navbarNav .nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      var nav = document.getElementById('navbarNav');
      if (!nav || !nav.classList.contains('show') || !window.bootstrap) return;
      var instance = bootstrap.Collapse.getInstance(nav);
      if (!instance) return;

      // Keep keyboard focus at the destination after its menu link is hidden.
      var target = document.getElementById(link.hash.slice(1));
      if (target) {
        nav.addEventListener('hidden.bs.collapse', function () {
          target.setAttribute('tabindex', '-1');
          target.focus({ preventScroll: true });
          target.addEventListener('blur', function () {
            target.removeAttribute('tabindex');
          }, { once: true });
        }, { once: true });
      }
      instance.hide();
    });
  });
})();
