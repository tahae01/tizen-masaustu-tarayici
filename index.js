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

  function initTvToolbar() {
    if (!document.body || document.getElementById("tb-tv-bar")) return;

    if (!document.body.style.backgroundColor && !document.documentElement.style.backgroundColor) {
      document.documentElement.style.backgroundColor = "#ffffff";
      document.body.style.backgroundColor = "#ffffff";
    }

    var bar = document.createElement("div");
    bar.id = "tb-tv-bar";
    bar.style.cssText = "position:fixed;top:0;left:0;right:0;height:76px;background:#0f172a;padding:12px 24px;z-index:2147483647;display:flex;align-items:center;gap:12px;box-sizing:border-box;border-bottom:2px solid #38bdf8;font-family:sans-serif;";

    var backBtn = document.createElement("button");
    backBtn.textContent = "Geri";
    backBtn.style.cssText = "height:50px;padding:0 20px;font-size:20px;font-weight:bold;border-radius:8px;border:2px solid #475569;background:#1e293b;color:#f8fafc;cursor:pointer;";

    var input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Site adresi yazin (ornek: wikipedia.org)";
    input.value = window.location.href.indexOf("google.com") !== -1 ? "" : window.location.href;
    input.style.cssText = "flex:1;height:50px;padding:0 18px;font-size:22px;border-radius:8px;border:2px solid #38bdf8;background:#1e293b;color:#ffffff;outline:none;box-sizing:border-box;";

    var goBtn = document.createElement("button");
    goBtn.textContent = "Git";
    goBtn.style.cssText = "height:50px;padding:0 26px;font-size:20px;font-weight:bold;border-radius:8px;border:none;background:#38bdf8;color:#0f172a;cursor:pointer;";

    function navigate() {
      var val = input.value.trim();
      if (!val) return;
      if (val.indexOf("http://") !== 0 && val.indexOf("https://") !== 0) {
        val = val.indexOf(".") !== -1 ? "https://" + val : "https://html.duckduckgo.com/html/?q=" + encodeURIComponent(val);
      }
      window.location.href = val;
    }

    backBtn.onclick = function () { window.history.back(); };
    goBtn.onclick = navigate;

    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.keyCode === 13) {
        navigate();
      } else if (e.keyCode === 39) {
        goBtn.focus();
      } else if (e.keyCode === 37 && input.selectionStart === 0) {
        backBtn.focus();
      }
    });

    backBtn.addEventListener("keydown", function (e) {
      if (e.keyCode === 39) input.focus();
    });

    goBtn.addEventListener("keydown", function (e) {
      if (e.keyCode === 37) input.focus();
    });

    bar.appendChild(backBtn);
    bar.appendChild(input);
    bar.appendChild(goBtn);
    document.body.appendChild(bar);
    document.body.style.paddingTop = "76px";

    setTimeout(function () { input.focus(); }, 300);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTvToolbar);
  } else {
    initTvToolbar();
  }
})();
