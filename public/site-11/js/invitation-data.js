/* Mehfill.in — Site 11 Data Schema (Emerald Nikah & Walima) */
(function (global) {
  "use strict";

  var DEFAULT_INVITATION = {
    couple: {
      brideName: "Ayesha Siddiqui",
      groomName: "Azaan Qureshi",
      brideNameFirst: "Ayesha",
      groomNameFirst: "Azaan",
      initials: "A · A",
      introduction: "In the Name of Allah, the Most Gracious",
      brideParents: "Daughter of Mr. Tariq & Mrs. Saba Siddiqui",
      groomParents: "Son of Mr. Salman & Mrs. Farida Qureshi",
      brideBio: "Graceful, kind-hearted and deeply devoted to family and timeless traditions.",
      groomBio: "Warm, grounded and grateful for every blessing on this new journey together.",
      welcomeMessage: "With the blessings of Allah and our beloved families, we warmly invite you to share in our joy, prayers and cherished moments as we unite in Nikah."
    },
    hero: {
      eyebrow: "The Nikah Ceremony",
      subtitle: "Cordially Invite You To Their Nikah & Walima",
      openLabel: "Open Invitation"
    },
    event: {
      date: "2027-01-24",
      dateDisplay: "24 January 2027",
      weekday: "Sunday",
      time: "19:00",
      timeDisplay: "7:00 PM onwards",
      venueName: "Emerald Courtyard Palace",
      address: "Banjara Hills, Hyderabad, Telangana 500034",
      notes: "Valet parking available. Traditional modest & festive attire warmly encouraged.",
      mapQuery: "Banjara Hills Hyderabad",
      events: [
        { id: "e1", tag: "Pre-Nikah Gathering", title: "Mehendi & Dua", date: "23 January 2027", time: "5:00 PM", venue: "The Jasmine Courtyard", description: "An intimate evening of henna, warm laughter and family blessings." },
        { id: "e2", tag: "Sacred Covenant", title: "Nikah Ceremony", date: "24 January 2027", time: "7:00 PM", venue: "Emerald Courtyard Palace", description: "Join us as we seek Allah's blessings in the sacred bond of Nikah." },
        { id: "e3", tag: "Celebration Feast", title: "Walima Reception", date: "25 January 2027", time: "8:00 PM", venue: "The Grand Heritage Hall", description: "Dinner, heartfelt conversations and joyous celebration with family & friends." }
      ]
    },
    rsvp: {
      enabled: true,
      message: "Kindly confirm your presence so we can welcome you warmly, Insha'Allah."
    },
    music: { enabled: true, src: "assets/audio/music.mp3" }
  };

  global.MehfillSite11Data = {
    DEFAULT: DEFAULT_INVITATION,
    load: function () { return JSON.parse(JSON.stringify(DEFAULT_INVITATION)); }
  };
})(window);
