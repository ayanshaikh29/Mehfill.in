/* Mehfill.in — Site 10: Interactive Animations, Pull-to-Reveal Date, Countdown, Petals & RSVP */
(function () {
  "use strict";

  function init() {
    var gate = document.getElementById("opening-gate");
    var openBtn = document.getElementById("open-invite-btn");
    var audio = document.getElementById("bg-music");
    var musicBtn = document.getElementById("music-toggle");
    var isPlaying = false;

    function toggleMusic(forcePlay) {
      if (!audio || !musicBtn) return;
      if (forcePlay === true || audio.paused) {
        audio.play().then(function () {
          isPlaying = true;
          musicBtn.classList.add("is-playing");
        }).catch(function () {});
      } else {
        audio.pause();
        isPlaying = false;
        musicBtn.classList.remove("is-playing");
      }
    }

    if (musicBtn) {
      musicBtn.addEventListener("click", function () { toggleMusic(); });
    }

    function openInvitation() {
      if (gate) gate.classList.add("is-open");
      document.body.classList.remove("mf-locked");
      var hero = document.querySelector(".hero-section");
      if (hero) hero.classList.add("is-entered");
      var d = window.__SITE10_DATA;
      if (!d || !d.music || d.music.enabled !== false) {
        toggleMusic(true);
      }
    }

    if (openBtn) openBtn.addEventListener("click", openInvitation);
    if (!gate) {
      var heroEl = document.querySelector(".hero-section");
      if (heroEl) heroEl.classList.add("is-entered");
    }

    // Scroll Reveal Observer
    var reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      reveals.forEach(function (el) { io.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add("is-visible"); });
    }

    // Framer-style Scroll Progress & Active Dock Link
    var progressBar = document.getElementById("scroll-progress");
    var dockLinks = document.querySelectorAll(".framer-dock .dock-link");
    var trackedSections = ["sec-hero", "sec-pull-date", "sec-events", "sec-venue", "sec-rsvp"];
    window.addEventListener("scroll", function () {
      var doc = document.documentElement;
      var maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      if (progressBar) {
        progressBar.style.width = Math.min(100, (window.scrollY / maxScroll) * 100) + "%";
      }
      var activeId = trackedSections[0];
      trackedSections.forEach(function (id) {
        var el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) {
          activeId = id;
        }
      });
      dockLinks.forEach(function (link) {
        var href = link.getAttribute("href");
        if (href === "#" + activeId) link.classList.add("is-active");
        else if (!link.classList.contains("dock-cta")) link.classList.remove("is-active");
      });
    }, { passive: true });

    // Unique Rassi (Rope) Pull-to-Reveal Date Interaction
    var curtain = document.getElementById("pull-curtain");
    var handle = document.getElementById("pull-handle");
    var rassiAssembly = document.getElementById("rassi-assembly");
    var rassiCord = document.getElementById("rassi-cord");
    var pullCard = document.getElementById("pull-card");
    var confettiCanvas = document.getElementById("reveal-confetti");
    var revealed = false;
    var dragging = false;
    var startY = 0;
    var deltaY = 0;

    function burstConfetti() {
      if (!confettiCanvas) return;
      var ctx = confettiCanvas.getContext("2d");
      if (!ctx) return;
      confettiCanvas.width = confettiCanvas.offsetWidth;
      confettiCanvas.height = confettiCanvas.offsetHeight;
      var colors = ["#c5a059", "#9d5538", "#e8c891", "#d98880", "#ffffff"];
      var parts = [];
      for (var i = 0; i < 42; i++) {
        parts.push({
          x: confettiCanvas.width / 2,
          y: confettiCanvas.height / 2,
          vx: (Math.random() - 0.5) * 8,
          vy: (Math.random() - 0.7) * 8,
          r: 2.5 + Math.random() * 3.5,
          c: colors[i % colors.length],
          a: 1
        });
      }
      var frame = 0;
      function draw() {
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        parts.forEach(function (p) {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.18;
          p.a -= 0.018;
          if (p.a > 0) {
            ctx.globalAlpha = p.a;
            ctx.fillStyle = p.c;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
          }
        });
        frame++;
        if (frame < 55) requestAnimationFrame(draw);
        else ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      }
      requestAnimationFrame(draw);
    }

    function completeReveal() {
      if (revealed || !curtain) return;
      revealed = true;
      curtain.classList.remove("is-dragging");
      curtain.style.height = "";
      if (rassiCord) rassiCord.style.height = "";
      curtain.classList.add("is-revealed");
      burstConfetti();
    }

    if (curtain && handle && pullCard) {
      function onStart(y) {
        if (revealed) return;
        dragging = true;
        startY = y;
        deltaY = 0;
        curtain.classList.add("is-dragging");
      }
      function onMove(y) {
        if (!dragging || revealed) return;
        deltaY = Math.max(0, Math.min(124, y - startY));
        curtain.style.height = (132 + deltaY) + "px";
        if (rassiCord) rassiCord.style.height = (28 + deltaY * 0.25) + "px";
        if (deltaY >= 55) {
          dragging = false;
          completeReveal();
        }
      }
      function onEnd() {
        if (!dragging || revealed) return;
        dragging = false;
        curtain.classList.remove("is-dragging");
        if (deltaY < 8) {
          // Simple click/tap on the scroll rod or tassel also unrolls smoothly
          completeReveal();
        } else if (deltaY < 55) {
          curtain.style.height = "";
          if (rassiCord) rassiCord.style.height = "";
        }
      }

      var dragTarget = handle;
      dragTarget.addEventListener("mousedown", function (e) { onStart(e.clientY); });
      window.addEventListener("mousemove", function (e) { onMove(e.clientY); });
      window.addEventListener("mouseup", onEnd);

      dragTarget.addEventListener("touchstart", function (e) {
        if (e.touches[0]) onStart(e.touches[0].clientY);
      }, { passive: true });
      dragTarget.addEventListener("touchmove", function (e) {
        if (e.touches[0]) onMove(e.touches[0].clientY);
      }, { passive: true });
      dragTarget.addEventListener("touchend", onEnd);
    }

    // Live Countdown
    function updateCountdown() {
      var d = window.__SITE10_DATA || (window.MehfillSite10Data && window.MehfillSite10Data.DEFAULT);
      if (!d || !d.event) return;
      var targetStr = (d.event.date || "2026-12-20") + "T" + (d.event.time || "18:00") + ":00";
      var target = new Date(targetStr).getTime();
      var diff = Math.max(0, target - Date.now());
      var days = Math.floor(diff / 86400000);
      var hours = Math.floor((diff % 86400000) / 3600000);
      var mins = Math.floor((diff % 3600000) / 60000);
      var secs = Math.floor((diff % 60000) / 1000);
      var pad = function (n) { return n < 10 ? "0" + n : String(n); };
      var elD = document.getElementById("cd-days");
      var elH = document.getElementById("cd-hours");
      var elM = document.getElementById("cd-mins");
      var elS = document.getElementById("cd-secs");
      if (elD) elD.textContent = pad(days);
      if (elH) elH.textContent = pad(hours);
      if (elM) elM.textContent = pad(mins);
      if (elS) elS.textContent = pad(secs);
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);

    // Gallery Lightbox
    var lb = document.getElementById("gallery-lightbox");
    var lbImg = document.getElementById("lb-image");
    var lbCap = document.getElementById("lb-caption");
    var lbClose = document.getElementById("lb-close");
    var lbBack = document.getElementById("lb-backdrop");

    document.addEventListener("click", function (e) {
      var tile = e.target.closest && e.target.closest(".gallery-tile");
      if (tile && lb && lbImg) {
        lbImg.src = tile.getAttribute("data-src") || "";
        if (lbCap) lbCap.textContent = tile.getAttribute("data-caption") || "";
        lb.classList.add("is-open");
        lb.setAttribute("aria-hidden", "false");
      }
    });
    function closeLb() {
      if (!lb) return;
      lb.classList.remove("is-open");
      lb.setAttribute("aria-hidden", "true");
    }
    if (lbClose) lbClose.addEventListener("click", closeLb);
    if (lbBack) lbBack.addEventListener("click", closeLb);

    // Falling Petals Canvas
    var pCanvas = document.getElementById("petals-canvas");
    if (pCanvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      var pCtx = pCanvas.getContext("2d");
      var resizeP = function () {
        pCanvas.width = window.innerWidth;
        pCanvas.height = window.innerHeight;
      };
      resizeP();
      window.addEventListener("resize", resizeP);
      var pColors = ["rgba(197,160,89,0.45)", "rgba(217,136,128,0.4)", "rgba(232,213,168,0.5)"];
      var petals = [];
      for (var i = 0; i < 16; i++) {
        petals.push({
          x: Math.random() * pCanvas.width,
          y: Math.random() * pCanvas.height,
          s: 4 + Math.random() * 6,
          vy: 0.4 + Math.random() * 0.7,
          vx: (Math.random() - 0.5) * 0.4,
          a: Math.random() * Math.PI * 2,
          c: pColors[i % pColors.length]
        });
      }
      function tickPetals() {
        pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
        petals.forEach(function (pt) {
          pt.y += pt.vy;
          pt.x += pt.vx + Math.sin(pt.y * 0.015) * 0.3;
          pt.a += 0.015;
          if (pt.y > pCanvas.height + 20) { pt.y = -15; pt.x = Math.random() * pCanvas.width; }
          pCtx.save();
          pCtx.translate(pt.x, pt.y);
          pCtx.rotate(pt.a);
          pCtx.fillStyle = pt.c;
          pCtx.beginPath();
          pCtx.ellipse(0, 0, pt.s, pt.s * 0.55, 0, 0, Math.PI * 2);
          pCtx.fill();
          pCtx.restore();
        });
        requestAnimationFrame(tickPetals);
      }
      requestAnimationFrame(tickPetals);
    }

    // RSVP Submission (posts to /api/rsvp when live on /i/<slug>, localStorage fallback on demo)
    var form = document.getElementById("rsvp-form");
    var statusEl = document.getElementById("rsvp-status");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var fd = new FormData(form);
        var m = window.location.pathname.match(/^\/i\/([a-z0-9-]+)/i);
        if (m) {
          fd.set("slug", m[1]);
          fetch("/api/rsvp", { method: "POST", body: fd })
            .then(function (r) { return r.json(); })
            .then(function (j) {
              if (statusEl) statusEl.textContent = j.ok ? "Thank you! Your RSVP has been recorded." : (j.error || "Could not submit RSVP.");
              if (j.ok) form.reset();
            })
            .catch(function () {
              if (statusEl) statusEl.textContent = "Network error. Please try again.";
            });
        } else {
          if (statusEl) statusEl.textContent = "Thank you! (Demo preview — live invitations save RSVPs to your dashboard.)";
          form.reset();
        }
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
