/* Mehfill.in — Site 10: Minimalist Editorial Wedding Data & Storage Engine */
(function (global) {
  "use strict";

  var TEMPLATE_ID = "minimalist-ivory-union";
  var STORAGE_KEY = "mehfill:" + TEMPLATE_ID + ":draft:v1";
  var RSVP_KEY = "mehfill:" + TEMPLATE_ID + ":rsvps";

  var DEFAULT_INVITATION = {
    templateId: TEMPLATE_ID,
    templateName: "Minimalist Ivory Union",

    couple: {
      brideName: "Riya Sharma",
      groomName: "Aarav Mehta",
      brideNameFirst: "Riya",
      groomNameFirst: "Aarav",
      displayName: "Riya & Aarav",
      initials: "R · A",
      brideParents: "Daughter of Mr. Rajesh & Mrs. Kavita Sharma",
      groomParents: "Son of Mr. Sanjay & Mrs. Meera Mehta",
      brideBio: "An architectural designer with a love for quiet mornings, handmade stationery and timeless poetry.",
      groomBio: "A product strategist who believes the best moments in life are shared over warm chai and long conversations.",
      introduction: "Together With Their Families",
      welcomeMessage: "With grateful hearts and boundless joy, we invite you to share in the warmth, laughter and blessings as we begin our forever together.",
      closingMessage: "Your presence, warm smiles and blessings mean the world to us.",
      illustration: "assets/images/couple-faceless.png"
    },

    hero: {
      eyebrow: "The Wedding Celebration",
      subtitle: "Invite You To Celebrate Their Wedding",
      openLabel: "Open Invitation"
    },

    event: {
      date: "2026-12-20",
      dateDisplay: "20 December 2026",
      weekday: "Sunday",
      time: "18:00",
      timeDisplay: "6:00 PM onwards",
      venueName: "The Ivory Courtyard & Heritage Lawns",
      address: "42 Heritage Avenue, Koregaon Park, Pune, Maharashtra 411001",
      mapsUrl: "https://maps.google.com/?q=Koregaon+Park+Pune",
      notes: "Valet parking available at the main gate. Festive Indian & pastel attire encouraged.",
      events: [
        {
          id: "e1",
          tag: "Morning Celebration",
          title: "Haldi & Mehendi",
          date: "19 December 2026",
          time: "11:00 AM",
          venue: "The Sunlit Courtyard",
          image: "assets/images/event-haldi.jpg",
          description: "Bright marigolds, henna artistry, folk music and joyful family laughter."
        },
        {
          id: "e2",
          tag: "Sacred Union",
          title: "Wedding Ceremony",
          date: "20 December 2026",
          time: "6:00 PM",
          venue: "The Ivory Pavilion",
          image: "assets/images/event-wedding.jpg",
          description: "Our sacred wedding vows and family blessings amidst glowing candles and roses."
        },
        {
          id: "e3",
          tag: "Evening Feast",
          title: "Grand Reception",
          date: "20 December 2026",
          time: "8:30 PM",
          venue: "Heritage Banquet Lawn",
          image: "assets/images/event-reception.jpg",
          description: "Dinner, live acoustic melodies and celebrations under the winter stars."
        }
      ]
    },

    story: {
      heading: "Moments That Led Us Here",
      milestones: [
        { date: "October 2023", title: "First Coffee", description: "A rainy afternoon in Pune turned a twenty-minute catch-up into four hours of effortless conversation." },
        { date: "March 2025", title: "The Proposal", description: "Under golden sunset skies, a quiet promise was made with both families' blessings." },
        { date: "December 2026", title: "Forever Begins", description: "We cannot wait to celebrate this next chapter with everyone we hold dear." }
      ]
    },

    gallery: {
      heading: "Captured Moments",
      items: [
        { url: "assets/images/gallery-1.jpg", caption: "Hands Intertwined" },
        { url: "assets/images/gallery-2.jpg", caption: "Walking Into Forever" },
        { url: "assets/images/gallery-3.jpg", caption: "Dusk & Diyas" },
        { url: "cover.jpg", caption: "Ivory & Gold Minimalist" }
      ]
    },

    rsvp: {
      enabled: true,
      message: "Kindly confirm your presence so we can welcome you warmly."
    },

    music: {
      enabled: true,
      src: "assets/audio/music.mp3"
    }
  };

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function loadData() {
    var base = clone(DEFAULT_INVITATION);
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var saved = JSON.parse(raw);
        if (saved && typeof saved === "object") {
          ["couple", "hero", "event", "story", "gallery", "rsvp", "music"].forEach(function (k) {
            if (saved[k] && typeof saved[k] === "object") {
              Object.assign(base[k], saved[k]);
            }
          });
        }
      }
    } catch (e) {}
    return base;
  }

  function saveData(data) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (e) {}
  }

  function resetData() {
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    return clone(DEFAULT_INVITATION);
  }

  global.MehfillSite10Data = {
    TEMPLATE_ID: TEMPLATE_ID,
    STORAGE_KEY: STORAGE_KEY,
    RSVP_KEY: RSVP_KEY,
    DEFAULT: DEFAULT_INVITATION,
    load: loadData,
    save: saveData,
    reset: resetData
  };
})(window);
