/* Mehfill.in — Site 11 DOM Renderer */
(function (global) {
  "use strict";

  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  function esc(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function getByPath(obj, path) {
    return path.split(".").reduce(function (acc, k) { return acc && acc[k] !== undefined ? acc[k] : undefined; }, obj);
  }
  function formatDisplayDate(iso) {
    var p = String(iso || "").split("-");
    if (p.length !== 3) return iso || "";
    var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    return Number.isNaN(d.getTime()) ? iso : d.getDate() + " " + MONTHS[d.getMonth()] + " " + d.getFullYear();
  }
  function formatWeekday(iso) {
    var p = String(iso || "").split("-");
    if (p.length !== 3) return "";
    var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    return Number.isNaN(d.getTime()) ? "" : WEEKDAYS[d.getDay()];
  }
  function formatTime12(t) {
    var m = /^(\d{1,2}):(\d{2})$/.exec(String(t || "").trim());
    if (!m) return t || "";
    var h = Number(m[1]);
    var s = h >= 12 ? "PM" : "AM";
    return (h % 12 || 12) + ":" + m[2] + " " + s + " onwards";
  }

  function render(customData) {
    if (!global.MehfillSite11Data) return;
    var data = customData || global.MehfillSite11Data.load();
    global.__SITE11_DATA = data;

    if (data.couple) {
      data.couple.brideNameFirst = (data.couple.brideName || "Zoya").trim().split(/\s+/)[0];
      data.couple.groomNameFirst = (data.couple.groomName || "Azaan").trim().split(/\s+/)[0];
      data.couple.initials = data.couple.brideNameFirst.charAt(0).toUpperCase() + " · " + data.couple.groomNameFirst.charAt(0).toUpperCase();
    }
    if (data.event) {
      data.event.dateDisplay = formatDisplayDate(data.event.date) || data.event.dateDisplay;
      data.event.weekday = formatWeekday(data.event.date) || data.event.weekday;
      data.event.timeDisplay = formatTime12(data.event.time) || data.event.timeDisplay;
    }

    var OPTIONAL = { "couple.brideParents": true, "couple.groomParents": true, "couple.brideBio": true, "couple.groomBio": true };
    document.querySelectorAll("[data-bind]").forEach(function (el) {
      var key = el.getAttribute("data-bind");
      var val = getByPath(data, key);
      if (val !== undefined && val !== null && val !== "") {
        el.textContent = String(val);
        if (OPTIONAL[key]) el.style.display = "";
      } else if (OPTIONAL[key]) {
        el.textContent = "";
        el.style.display = "none";
      }
    });

    var evEl = document.getElementById("events-list");
    if (evEl && data.event && Array.isArray(data.event.events)) {
      evEl.innerHTML = data.event.events.map(function (ev) {
        return '<article class="event-card reveal is-visible">' +
          (ev.tag ? '<span class="event-tag">' + esc(ev.tag) + '</span>' : '') +
          '<h3>' + esc(ev.title) + '</h3>' +
          '<p class="event-meta">' + esc(ev.date) + (ev.time ? ' · ' + esc(ev.time) : '') + '</p>' +
          (ev.venue ? '<p class="event-venue">' + esc(ev.venue) + '</p>' : '') +
          (ev.description ? '<p class="event-desc">' + esc(ev.description) + '</p>' : '') +
          '</article>';
      }).join("");
    }
  }

  global.MehfillSite11Render = render;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { render(); });
  } else {
    render();
  }
})(window);
