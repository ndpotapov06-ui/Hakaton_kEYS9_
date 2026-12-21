// Аккордеон «Частые вопросы»: можно открыть несколько пунктов сразу
document.querySelectorAll('.qa-btn').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    btn.closest('.qa-item').classList.toggle('is-open', !open);
  });
});

// MAX: у мессенджера нет ссылки на чат по номеру, поэтому показываем номер и даём его скопировать
(function () {
  var dlg = document.getElementById('max-dialog');
  var open = document.querySelector('[data-max-open]');
  if (!dlg || !open || typeof dlg.showModal !== 'function') return;
  open.addEventListener('click', function (e) { e.preventDefault(); dlg.showModal(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  var copy = dlg.querySelector('[data-copy]');
  if (copy) {
    copy.addEventListener('click', function () {
      var num = copy.getAttribute('data-copy'), old = copy.textContent;
      function done() { copy.textContent = 'Скопировано ✓'; setTimeout(function () { copy.textContent = old; }, 1800); }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(num).then(done, fail);
      } else { fail(); }
      function fail() {
        var t = document.createElement('textarea'); t.value = num; document.body.appendChild(t);
        t.select(); try { document.execCommand('copy'); done(); } catch (err) {} t.remove();
      }
    });
  }
})();

// Мобильное меню с плавным выезжанием справа
(function () {
  var openBtn = document.querySelector('[data-qa-menu-open]');
  var drawer = document.getElementById('qa-mobile-drawer');
  if (!openBtn || !drawer) return;
  var panel = drawer.querySelector('.qa-mobile-drawer__panel');
  var closeEls = drawer.querySelectorAll('[data-qa-menu-close]');
  var closeTimer = null;

  function syncHeader() {
    var header = document.querySelector('header.site-header');
    if (!header) return;
    var isOpen = drawer.classList.contains('is-open');
    var scrolled = window.scrollY > 40 || isOpen;
    header.classList.toggle('is-scrolled', scrolled);
    header.setAttribute('data-scrolled', scrolled ? 'true' : 'false');
    header.setAttribute('data-qa-header-state', scrolled ? 'scrolled' : 'top');
  }

  function openDrawer() {
    if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
    drawer.hidden = false;
    document.body.style.overflow = 'hidden';
    openBtn.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        drawer.classList.add('is-open');
        syncHeader();
      });
    });
  }

  function closeDrawer() {
    drawer.classList.remove('is-open');
    document.body.style.overflow = '';
    openBtn.setAttribute('aria-expanded', 'false');
    syncHeader();
    if (closeTimer) clearTimeout(closeTimer);
    closeTimer = setTimeout(function () {
      if (!drawer.classList.contains('is-open')) {
        drawer.hidden = true;
      }
    }, 320);
  }

  openBtn.addEventListener('click', openDrawer);
  closeEls.forEach(function (el) { el.addEventListener('click', closeDrawer); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !drawer.hidden && drawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });

  syncHeader();
  window.addEventListener('scroll', syncHeader, { passive: true });
  window.addEventListener('resize', syncHeader, { passive: true });
})();
