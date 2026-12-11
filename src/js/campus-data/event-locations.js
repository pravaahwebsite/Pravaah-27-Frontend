// Links each event id (from src/js/events.js) to a place id (from places.js).
//   venue: null  -> no map popup button (online or campus-wide events)
//   start/end    -> optional, "YYYY-MM-DDTHH:MM" in local time. While now is between them, the venue
//                   shows the live lightning effect. Example:
//                   "cult-1": { name: "Group Dance", venue: "auditorium", start: "2027-02-08T10:00", end: "2027-02-08T13:00" }
// Lines marked TODO are guesses from your venue text. Check them.
const EVENT_LOCATIONS = {
  // TECH
  "tech-1":  { name: "Trekkon",                venue: "robotics-arena" },
  "tech-2":  { name: "Robo Soccer",            venue: "robotics-arena" },
  "tech-3":  { name: "Data Science Hackathon", venue: "uhl" },
  "tech-4":  { name: "Web Hackathon",          venue: "uhl" },
  "tech-5":  { name: "Blast off",              venue: "hockey-ground" },
  "tech-6":  { name: "Robo Race",              venue: null }, // TODO: "Open Arena Track" - pick a place
  "tech-7":  { name: "Free Fire Fury",         venue: null }, // online
  "tech-8":  { name: "BGMI",                   venue: null }, // online
  "tech-9":  { name: "Valorant",               venue: null }, // online
  "tech-10": { name: "Clash Royal",            venue: null }, // online
  "tech-11": { name: "Sci and tech quiz",      venue: "lhc" },
  "tech-12": { name: "IPL Auction",            venue: "lhc" },
  // CULT
  "cult-1": { name: "Group Dance", venue: "auditorium", start: "2026-02-08T10:00", end: "2027-02-08T13:00" },
  "cult-2":  { name: "Fashion Show",           venue: "auditorium" },
  "cult-3":  { name: "Street Battle",          venue: "sac" },
  "cult-5":  { name: "Tamasha",                venue: "bb-court", start: "2026-02-08T10:00", end: "2027-02-08T13:00" },
  "cult-6":  { name: "Spotlight",              venue: "community-centre" },
  "cult-7":  { name: "Face Painting",          venue: null }, // TODO: "Campus Arena" - pick a place
  "cult-8":  { name: "View Finder",            venue: null }, // campus wide
  "cult-10": { name: "51hr Film Making",       venue: null }, // campus wide
  "cult-12": { name: "General Quiz",           venue: "lhc" },
  "cult-13": { name: "Solo Dance",             venue: "auditorium" },
  "cult-14": { name: "Meme Mania",             venue: null }, // online
  // ENTREPRENEUR
  "ent-1":   { name: "Startup Expo",           venue: "exhibition-arena" },
  "ent-2":   { name: "Innovation Expo",        venue: null }, // TODO: only "campus" is given
  "ent-3":   { name: "B-Plan",                 venue: "lhc" },
  "ent-4":   { name: "Enigma",                 venue: null }  // TODO: "Seminar Hall" - pick a place
};