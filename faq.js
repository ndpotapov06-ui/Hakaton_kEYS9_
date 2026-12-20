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
  if (!dlg || !open || typeof dlg.showModal !== 'function') return; // без поддержки <dialog> сработает обычная ссылка
  open.addEventListener('click', function (e) { e.preventDefault(); dlg.showModal(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); }); // клик по фону закрывает
  var copy = dlg.querySelector('[data-copy]');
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
})();
