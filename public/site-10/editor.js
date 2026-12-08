(function () {
  "use strict";
  var store = window.MehfillSite10Data;
  if (!store) return;

  function fillForm(d) {
    document.getElementById("f-bride").value = d.couple.brideName || "";
    document.getElementById("f-groom").value = d.couple.groomName || "";
    document.getElementById("f-bride-parents").value = d.couple.brideParents || "";
    document.getElementById("f-groom-parents").value = d.couple.groomParents || "";
    document.getElementById("f-welcome").value = d.couple.welcomeMessage || "";
    document.getElementById("f-ill").value = d.couple.illustration || "assets/images/couple-faceless.png";
    document.getElementById("f-date").value = d.event.date || "";
    document.getElementById("f-time").value = d.event.time || "";
    document.getElementById("f-venue").value = d.event.venueName || "";
    document.getElementById("f-address").value = d.event.address || "";
    document.getElementById("f-maps").value = d.event.mapsUrl || "";
    document.getElementById("f-events").value = JSON.stringify(d.event.events || [], null, 2);
    document.getElementById("f-gallery").value = (d.gallery.items || []).map(function (i) { return i.url; }).join("\n");
  }

  var current = store.load();
  fillForm(current);

  document.getElementById("btn-save").addEventListener("click", function () {
    var d = store.load();
    d.couple.brideName = document.getElementById("f-bride").value.trim();
    d.couple.groomName = document.getElementById("f-groom").value.trim();
    d.couple.brideParents = document.getElementById("f-bride-parents").value.trim();
    d.couple.groomParents = document.getElementById("f-groom-parents").value.trim();
    d.couple.welcomeMessage = document.getElementById("f-welcome").value.trim();
    d.couple.illustration = document.getElementById("f-ill").value.trim() || "assets/images/couple-faceless.png";
    d.event.date = document.getElementById("f-date").value;
    d.event.time = document.getElementById("f-time").value;
    d.event.venueName = document.getElementById("f-venue").value.trim();
    d.event.address = document.getElementById("f-address").value.trim();
    d.event.mapsUrl = document.getElementById("f-maps").value.trim();
    try {
      var parsedEvents = JSON.parse(document.getElementById("f-events").value);
      if (Array.isArray(parsedEvents)) d.event.events = parsedEvents;
    } catch (e) {}
    var lines = document.getElementById("f-gallery").value.split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean);
    d.gallery.items = lines.map(function (u) { return { url: u, caption: "" }; });
    store.save(d);
    var frame = document.getElementById("preview-iframe");
    if (frame) frame.src = "index.html?raw=1&t=" + Date.now();
  });

  document.getElementById("btn-reset").addEventListener("click", function () {
    var d = store.reset();
    fillForm(d);
    var frame = document.getElementById("preview-iframe");
    if (frame) frame.src = "index.html?raw=1&t=" + Date.now();
  });
})();
