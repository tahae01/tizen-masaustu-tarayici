(function () {
  var desktopUA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

  function spoofProperty(target, prop, value) {
    try {
      Object.defineProperty(target, prop, {
        get: function () { return value; },
        configurable: true
      });
    } catch (e) {}
  }

  var navProto = window.Navigator ? window.Navigator.prototype : navigator;
  spoofProperty(navProto, "userAgent", desktopUA);
  spoofProperty(navProto, "appVersion", desktopUA.replace("Mozilla/", ""));
  spoofProperty(navProto, "platform", "Win32");
  spoofProperty(navProto, "vendor", "Google Inc.");
  spoofProperty(navProto, "webdriver", false);

  if (!window.chrome) {
    window.chrome = { runtime: {} };
  }

  // Kumandadan Sari tus (405) ile adres cubugu acma
  function toggleUrlBar() {
    var bar = document.getElementById("tb-ua-urlbar");
    if (bar) {
      bar.remove();
      return;
    }
    bar = document.createElement("div");
    bar.id = "tb-ua-urlbar";
    bar.style.cssText = "position:fixed;top:0;left:0;width:100%;background:#0f172a;padding:24px;z-index:2147483647;display:flex;box-shadow:0 8px 30px rgba(0,0,0,0.85);border-bottom:2px solid #38bdf8;";
    bar.innerHTML = '<input id="tb-ua-input" type="text" placeholder="Site adresi yazin (ornek: siteadi.com)" style="flex:1;font-size:24px;padding:14px 20px;border-radius:10px;border:none;background:#1e293b;color:#fff;outline:none;">';
    document.body.appendChild(bar);

    var input = document.getElementById("tb-ua-input");
    input.value = window.location.href;
    input.focus();
    input.select();

    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.keyCode === 13) {
        var val = input.value.trim();
        if (!val) return;
        if (val.indexOf("http://") !== 0 && val.indexOf("https://") !== 0) {
          val = val.indexOf(".") !== -1 ? "https://" + val : "https://www.google.com/search?q=" + encodeURIComponent(val);
        }
        window.location.href = val;
      } else if (e.key === "Escape" || e.keyCode === 10009 || e.keyCode === 27) {
        bar.remove();
      }
    });
  }

  window.addEventListener("keydown", function (e) {
    if (e.keyCode === 405) {
      e.preventDefault();
      toggleUrlBar();
    }
  });
})();