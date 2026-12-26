/* Mehfill.in — Site 11 Interactive Script */
(function () {
  "use strict";

  function init() {
    var gate = document.getElementById("opening-gate");
    var openBtn = document.getElementById("open-invite-btn");
    var audio = document.getElementById("bg-music");
    var musicBtn = document.getElementById("music-toggle");

    function toggleMusic(forcePlay) {
      if (!audio || !musicBtn) return;
      if (forcePlay === true || audio.paused) {
        audio.play().then(function () { musicBtn.classList.add("is-playing"); }).catch(function () {});
      } else {
        audio.pause();
        musicBtn.classList.remove("is-playing");
      }
    }
    if (musicBtn) musicBtn.addEventListener("click", function () { toggleMusic(); });

    if (openBtn) {
      openBtn.addEventListener("click", function () {
        if (gate) gate.classList.add("is-open");
        document.body.classList.remove("mf-locked");
        toggleMusic(true);
      });
    }

    // Scroll reveal
    var reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
        });
      }, { threshold: 0.12 });
      reveals.forEach(function (el) { io.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add("is-visible"); });
    }

    // Scroll progress bar
    var progressBar = document.getElementById("scroll-progress");
    window.addEventListener("scroll", function () {
      var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (progressBar) progressBar.style.width = Math.min(100, (window.scrollY / maxScroll) * 100) + "%";
    }, { passive: true });

    // Pull-to-Reveal Date Scroll
    var curtain = document.getElementById("pull-curtain");
    var handle = document.getElementById("pull-handle");
    var rassiCord = document.getElementById("rassi-cord");
    var revealed = false, dragging = false, startY = 0, deltaY = 0;

    function completeReveal() {
      if (revealed || !curtain) return;
      revealed = true;
      curtain.classList.remove("is-dragging");
      curtain.style.height = "";
      if (rassiCord) rassiCord.style.height = "";
      curtain.classList.add("is-revealed");
    }

    if (curtain && handle) {
      function onStart(y) { if (revealed) return; dragging = true; startY = y; deltaY = 0; curtain.classList.add("is-dragging"); }
      function onMove(y) {
        if (!dragging || revealed) return;
        deltaY = Math.max(0, Math.min(120, y - startY));
        curtain.style.height = (132 + deltaY) + "px";
        if (rassiCord) rassiCord.style.height = (28 + deltaY * 0.25) + "px";
        if (deltaY >= 55) { dragging = false; completeReveal(); }
      }
      function onEnd() {
        if (!dragging || revealed) return;
        dragging = false;
        curtain.classList.remove("is-dragging");
        if (deltaY < 8) completeReveal();
        else { curtain.style.height = ""; if (rassiCord) rassiCord.style.height = ""; }
      }
      handle.addEventListener("mousedown", function (e) { onStart(e.clientY); });
      window.addEventListener("mousemove", function (e) { onMove(e.clientY); });
      window.addEventListener("mouseup", onEnd);
      handle.addEventListener("touchstart", function (e) { if (e.touches[0]) onStart(e.touches[0].clientY); }, { passive: true });
      handle.addEventListener("touchmove", function (e) { if (e.touches[0]) onMove(e.touches[0].clientY); }, { passive: true });
      handle.addEventListener("touchend", onEnd);
    }

    // Countdown
    function updateCountdown() {
      var d = window.__SITE11_DATA || (window.MehfillSite11Data && window.MehfillSite11Data.DEFAULT);
      if (!d || !d.event) return;
      var target = new Date((d.event.date || "2027-01-24") + "T" + (d.event.time || "19:00") + ":00+05:30").getTime();
      var diff = Math.max(0, target - Date.now());
      var pad = function (n) { return n < 10 ? "0" + n : String(n); };
      var days = Math.floor(diff / 86400000);
      var hours = Math.floor((diff % 86400000) / 3600000);
      var mins = Math.floor((diff % 3600000) / 60000);
      var secs = Math.floor((diff % 60000) / 1000);
      if (isNaN(diff)) return;
      document.getElementById("cd-days").textContent = pad(days);
      document.getElementById("cd-hours").textContent = pad(hours);
      document.getElementById("cd-mins").textContent = pad(mins);
      document.getElementById("cd-secs").textContent = pad(secs);
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);

    // Falling Petals Canvas
    var canvas = document.getElementById("petals-canvas");
    if (canvas && canvas.getContext) {
      var ctx = canvas.getContext("2d");
      var petals = [];
      function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
      resize();
      window.addEventListener("resize", resize);
      for (var i = 0; i < 18; i++) {
        petals.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, r: 3 + Math.random() * 4, vy: 0.6 + Math.random() * 1.0, vx: (Math.random() - 0.5) * 0.6, a: Math.random() * Math.PI });
      }
      function loop() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        petals.forEach(function (p) {
          p.y += p.vy; p.x += p.vx + Math.sin(p.a) * 0.3; p.a += 0.02;
          if (p.y > canvas.height + 10) { p.y = -10; p.x = Math.random() * canvas.width; }
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a);
          ctx.fillStyle = "rgba(200, 162, 82, 0.45)";
          ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        });
        requestAnimationFrame(loop);
      }
      loop();
    }

    // RSVP form
    var form = document.getElementById("rsvp-form");
    var statusEl = document.getElementById("rsvp-status");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var fd = new FormData(form);
        var name = String(fd.get("name") || "").trim();
        if (!name) return;
        fetch("/api/rsvp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: name,
            phone: String(fd.get("phone") || ""),
            attending: fd.get("attending") === "yes",
            guests: Number(fd.get("guests") || 1),
            message: String(fd.get("message") || "")
          })
        }).catch(function () {});
        if (statusEl) statusEl.textContent = "JazakAllah Khair, " + name + "! Your RSVP & duas have been received.";
        form.reset();
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
