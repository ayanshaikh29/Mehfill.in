(function () {
  try {
    var p = window.location.pathname || "";
    var s = window.location.search || "";
    // Never frame inside an iframe, on live customer /i/<slug> URLs, or when ?raw=1
    if (window.self !== window.top) return;
    if (p.indexOf("/i/") === 0) return;
    if (/[?&]raw=1(?:&|$)/.test(s)) return;

    // Prevent flash of unframed page while DOM parses
    var hide = document.createElement("style");
    hide.id = "mf-frame-hide";
    hide.textContent = "html,body{visibility:hidden!important;background:#e6e5e2!important;overflow:hidden!important;height:100%!important;margin:0!important;}";
    document.head.appendChild(hide);

    var m = p.match(/\/(site-(?:1[0-4]|[1-9]))(?:\/|$)/);
    var site = m ? m[1] : "site-9";
    var rawSrc = "/" + site + "/index.html?raw=1";

    function mountFrame() {
      var title = document.title || "Mehfill.in Live Demo";
      // Remove site-specific stylesheets from outer wrapper so they don't clash
      var links = document.querySelectorAll('link[rel="stylesheet"], style:not(#mf-frame-hide)');
      for (var i = 0; i < links.length; i++) {
        links[i].parentNode && links[i].parentNode.removeChild(links[i]);
      }

      var css = document.createElement("style");
      css.textContent =
        "*,*::before,*::after{box-sizing:border-box}" +
        "html,body{visibility:visible!important;margin:0!important;padding:0!important;width:100%!important;height:100dvh!important;overflow:hidden!important;" +
        "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;" +
        "background:radial-gradient(ellipse at 25% 20%,#f2f1ef 0%,#e6e5e2 55%,#dcdbd8 100%)!important;color:#1c1917;}" +
        ".mf-wrap{display:flex;flex-direction:column;width:100%;height:100dvh;}" +
        ".mf-bar{height:52px;padding:0 16px;display:flex;align-items:center;justify-content:space-between;gap:12px;" +
        "background:rgba(250,246,240,0.92);border-bottom:1px solid rgba(28,25,23,0.08);flex-shrink:0;}" +
        ".mf-btn{display:inline-flex;align-items:center;gap:6px;padding:7px 14px;border-radius:999px;font-size:12px;font-weight:600;text-decoration:none;" +
        "color:#1c1917;background:#fff;border:1px solid rgba(28,25,23,0.14);transition:background .15s;}" +
        ".mf-btn:hover{background:#f5f0e8;}" +
        ".mf-btn-buy{background:#822433;color:#fff;border-color:#822433;}" +
        ".mf-btn-buy:hover{background:#6c1d29;}" +
        ".mf-title{font-size:13px;font-weight:600;color:#1c1917;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:42vw;}" +
        ".mf-stage{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:14px 16px;min-height:0;}" +
        ".mf-phone-outer{position:relative;width:min(378px,88vw,calc((100dvh - 108px) * 780 / 1634));aspect-ratio:780/1634;border-radius:52px;padding:3px;" +
        "background:linear-gradient(145deg,#dad7d0 0%,#9b9890 22%,#cbc8c0 50%,#7d7a73 78%,#cfccc5 100%);" +
        "box-shadow:22px 28px 55px rgba(0,0,0,.24),8px 12px 22px rgba(0,0,0,.14),0 1px 3px rgba(0,0,0,.12);}" +
        ".mf-btn-hw{position:absolute;width:3px;background:linear-gradient(180deg,#c8c5bd,#8a8780);pointer-events:none;}" +
        ".mf-hw-action{left:-3px;top:88px;height:24px;border-radius:3px 0 0 3px;}" +
        ".mf-hw-vol1{left:-3px;top:128px;height:44px;border-radius:3px 0 0 3px;}" +
        ".mf-hw-vol2{left:-3px;top:182px;height:44px;border-radius:3px 0 0 3px;}" +
        ".mf-hw-pwr{right:-3px;top:146px;height:64px;border-radius:0 3px 3px 0;}" +
        ".mf-bezel{position:relative;width:100%;height:100%;display:flex;flex-direction:column;border-radius:49px;padding:9px;background:#0a0a0b;box-shadow:inset 0 0 0 1px rgba(255,255,255,.1);}" +
        ".mf-island{position:absolute;top:16px;left:50%;transform:translateX(-50%);z-index:20;height:22px;width:90px;border-radius:999px;background:#000;" +
        "display:flex;align-items:center;justify-content:flex-end;padding-right:8px;box-shadow:0 1px 2px rgba(255,255,255,.08);pointer-events:none;}" +
        ".mf-cam{width:10px;height:10px;border-radius:50%;background:#131826;border:1px solid rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center;}" +
        ".mf-cam-dot{width:4px;height:4px;border-radius:50%;background:rgba(59,102,176,.75);}" +
        ".mf-screen{position:relative;width:100%;flex:1;min-height:0;border-radius:41px;overflow:hidden;background:#0c0a09;transform:translateZ(0);}" +
        ".mf-iframe{width:100%;height:100%;border:0;display:block;background:#fff;}" +
        ".mf-home{position:absolute;bottom:14px;left:50%;transform:translateX(-50%);z-index:20;width:96px;height:4px;border-radius:999px;background:rgba(255,255,255,.35);pointer-events:none;}" +
        "@media (max-width:640px){.mf-phone-outer{width:min(350px,88vw,calc((100dvh - 92px) * 780 / 1634));border-radius:44px;}.mf-bezel{border-radius:41px;padding:8px;}.mf-screen{border-radius:34px;}.mf-hide-sm{display:none;}}";
      document.head.appendChild(css);

      var hideEl = document.getElementById("mf-frame-hide");
      if (hideEl && hideEl.parentNode) hideEl.parentNode.removeChild(hideEl);

      document.body.className = "";
      document.body.innerHTML =
        '<div class="mf-wrap">' +
          '<header class="mf-bar">' +
            '<a class="mf-btn" href="/templates">&larr; All Designs</a>' +
            '<div class="mf-title">' + title.replace(/</g, "&lt;") + '</div>' +
            '<div style="display:flex;gap:8px;align-items:center;">' +
              '<a class="mf-btn mf-hide-sm" href="' + rawSrc + '" target="_blank" rel="noopener">Fullscreen &nearr;</a>' +
              '<a class="mf-btn mf-btn-buy" href="/templates">Use Design</a>' +
            '</div>' +
          '</header>' +
          '<main class="mf-stage">' +
            '<div class="mf-phone-outer">' +
              '<div class="mf-btn-hw mf-hw-action"></div>' +
              '<div class="mf-btn-hw mf-hw-vol1"></div>' +
              '<div class="mf-btn-hw mf-hw-vol2"></div>' +
              '<div class="mf-btn-hw mf-hw-pwr"></div>' +
              '<div class="mf-bezel">' +
                '<div class="mf-island"><span class="mf-cam"><span class="mf-cam-dot"></span></span></div>' +
                '<div class="mf-screen">' +
                  '<iframe class="mf-iframe" src="' + rawSrc + '" title="' + title.replace(/"/g, "&quot;") + '" allow="autoplay; fullscreen"></iframe>' +
                '</div>' +
                '<div class="mf-home"></div>' +
              '</div>' +
            '</div>' +
          '</main>' +
        '</div>';
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", mountFrame);
    } else {
      mountFrame();
    }
  } catch (e) {}
})();
