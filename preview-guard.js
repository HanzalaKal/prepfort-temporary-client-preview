(function () {
  var pages = ["/","/services/amazon-fba-and-walmart/","/services/e-commerce-fulfillment/","/services/warehousing-and-storage/","/services/contract-packaging/"];
  var timer;
  function notice() {
    var el = document.getElementById('preview-notice');
    if (!el) {
      el = document.createElement('div');
      el.id = 'preview-notice';
      el.setAttribute('role', 'status');
      el.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9999;background:#1C1E54;color:#fff;border:1px solid #F29A41;border-radius:100px;padding:12px 22px;font:600 14px/20px sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.25);width:max-content;max-width:calc(100vw - 32px);text-align:center';
      document.body.appendChild(el);
    }
    el.textContent = 'This page is not part of the preview.';
    el.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(function () { el.hidden = true; }, 2500);
  }
  window.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var raw = a.getAttribute('href');
    if (raw.charAt(0) === '#') return;
    var url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    e.preventDefault();
    e.stopPropagation();
    var p = url.pathname.replace(/\/?$/, '/');
    if (pages.indexOf(p) === -1) return notice();
    location.assign(p + url.hash);
  }, true);
})();
