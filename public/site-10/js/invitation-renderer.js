/* Mehfill.in — Site 10: Dynamic Renderer */
(function (global) {
  "use strict";

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getByPath(obj, path) {
    return path.split(".").reduce(function (acc, k) {
      return acc && acc[k] !== undefined ? acc[k] : undefined;
    }, obj);
  }

  function formatDisplayDate(iso) {
    if (!iso) return "";
    var d = new Date(iso + "T00:00:00");
    if (isNaN(d.getTime())) return iso;
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  }

  function formatWeekday(iso) {
    if (!iso) return "";
    var d = new Date(iso + "T00:00:00");
    if (isNaN(d.getTime())) return "";
    return d.toLocaleDateString("en-IN", { weekday: "long" });
  }

  function formatTime12(t) {
    if (!t) return "";
    var parts = String(t).split(":");
    var h = Number(parts[0]);
    if (isNaN(h)) return t;
    var m = parts[1] || "00";
    var suf = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return h + ":" + m + " " + suf + " onwards";
  }

  function renderAll(customData) {
    if (!global.MehfillSite10Data) return;
    var data = customData || global.MehfillSite10Data.load();
    global.__SITE10_DATA = data;

    // Derive convenience fields if edited
    if (data.couple) {
      data.couple.brideNameFirst = (data.couple.brideName || "Riya").trim().split(/\s+/)[0];
      data.couple.groomNameFirst = (data.couple.groomName || "Aarav").trim().split(/\s+/)[0];
      if (!data.couple.initials) {
        data.couple.initials =
          data.couple.brideNameFirst.charAt(0).toUpperCase() +
          " · " +
          data.couple.groomNameFirst.charAt(0).toUpperCase();
      }
    }
    if (data.event) {
      data.event.dateDisplay = formatDisplayDate(data.event.date) || data.event.dateDisplay;
      data.event.weekday = formatWeekday(data.event.date) || data.event.weekday;
      data.event.timeDisplay = formatTime12(data.event.time) || data.event.timeDisplay;
    }

    // Bind [data-bind]
    var OPTIONAL_KEYS = {
      "couple.brideParents": true,
      "couple.groomParents": true,
      "couple.brideBio": true,
      "couple.groomBio": true,
    };
    var nodes = document.querySelectorAll("[data-bind]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-bind");
      var val = getByPath(data, key);
      if (val !== undefined && val !== null && val !== "") {
        nodes[i].textContent = String(val);
        if (OPTIONAL_KEYS[key]) nodes[i].style.display = "";
      } else if (OPTIONAL_KEYS[key]) {
        nodes[i].textContent = "";
        nodes[i].style.display = "none";
      }
    }

    // Wax seal initials
    var seal = document.querySelector(".wax-seal");
    if (seal && data.couple && data.couple.initials) {
      seal.textContent = data.couple.initials.replace(/\s+/g, "");
    }

    // Couple illustration
    var ill = document.getElementById("couple-illustration-img");
    if (ill && data.couple && data.couple.illustration) {
      ill.src = data.couple.illustration;
    }

    // Story milestones
    var storyEl = document.getElementById("story-list");
    if (storyEl && data.story && Array.isArray(data.story.milestones)) {
      storyEl.innerHTML = data.story.milestones
        .map(function (m) {
          return (
            '<article class="story-item reveal is-visible">' +
            '<span class="story-date">' + esc(m.date) + "</span>" +
            "<h3>" + esc(m.title) + "</h3>" +
            "<p>" + esc(m.description) + "</p>" +
            "</article>"
          );
        })
        .join("");
    }

    // Wedding events
    var eventsEl = document.getElementById("events-list");
    if (eventsEl && data.event && Array.isArray(data.event.events)) {
      eventsEl.innerHTML = data.event.events
        .map(function (ev) {
          return (
            '<article class="event-card reveal is-visible">' +
            (ev.image
              ? '<div class="event-thumb"><img src="' + esc(ev.image) + '" alt="' + esc(ev.title) + '" loading="lazy" /></div>'
              : "") +
            (ev.tag ? '<span class="event-tag">' + esc(ev.tag) + "</span>" : "") +
            "<h3>" + esc(ev.title) + "</h3>" +
            '<p class="event-meta">' + esc(ev.date) + (ev.time ? " · " + esc(ev.time) : "") + "</p>" +
            (ev.venue ? '<p class="event-venue">' + esc(ev.venue) + "</p>" : "") +
            (ev.description ? '<p class="event-desc">' + esc(ev.description) + "</p>" : "") +
            "</article>"
          );
        })
        .join("");
    }

    // Maps link & embed
    var mapsLink = document.getElementById("venue-maps-link");
    var mapEmbed = document.getElementById("venue-map-embed");
    if (data.event) {
      var addrQuery = encodeURIComponent(data.event.address || data.event.venueName || "India");
      if (mapsLink) {
        mapsLink.href = data.event.mapsUrl || "https://maps.google.com/?q=" + addrQuery;
      }
      if (mapEmbed) {
        mapEmbed.src = "https://maps.google.com/maps?q=" + addrQuery + "&t=&z=14&ie=UTF8&iwloc=&output=embed";
      }
    }

    // Gallery
    var galEl = document.getElementById("gallery-list");
    if (galEl && data.gallery && Array.isArray(data.gallery.items)) {
      galEl.innerHTML = data.gallery.items
        .filter(function (item) { return item && item.url; })
        .map(function (item) {
          return (
            '<button type="button" class="gallery-tile reveal is-visible" data-src="' + esc(item.url) + '" data-caption="' + esc(item.caption || "") + '">' +
            '<img src="' + esc(item.url) + '" alt="' + esc(item.caption || "Wedding moment") + '" loading="lazy" />' +
            "</button>"
          );
        })
        .join("");
    }

    // Music
    var audio = document.getElementById("bg-music");
    if (audio && data.music && data.music.src) {
      var source = audio.querySelector("source");
      if (source && source.getAttribute("src") !== data.music.src) {
        source.setAttribute("src", data.music.src);
        audio.load();
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { renderAll(); });
  } else {
    renderAll();
  }

  global.MehfillSite10Render = renderAll;
})(window);
