
const PLACES = [
  {
    "id": "robotics-arena",
    "name": "Robotics Arena",
    "category": "venue",
    "lat": 20.151131,
    "lng": 85.665894,
    "desc": "Robotics events",
    "where": "Campus"
  },
  {
    "id": "uhl",
    "name": "UHL",
    "category": "venue",
    "lat": 20.14583,
    "lng": 85.674594,
    "desc": "Hackathons",
    "where": "Campus"
  },
  {
    "id": "hockey-ground",
    "name": "Hockey Ground",
    "category": "venue",
    "lat": 20.150487,
    "lng": 85.663127,
    "desc": "Outdoor events",
    "where": "Campus"
  },
  {
    "id": "bb-court",
    "name": "BB Court",
    "category": "venue",
    "lat": 20.151141,
    "lng": 85.666195,
    "desc": "Street play and sports",
    "where": "Campus"
  },
  {
    "id": "community-centre",
    "name": "Community Centre",
    "category": "venue",
    "lat": 20.152682,
    "lng": 85.66067,
    "desc": "Theatre events",
    "where": "Campus"
  },
  {
    "id": "exhibition-arena",
    "name": "Exhibition Arena",
    "category": "venue",
    "lat": 20.151212,
    "lng": 85.665648,
    "desc": "Startup Expo",
    "where": "Campus"
  },
  {
    "id": "main-gate",
    "name": "Main Gate",
    "category": "essential",
    "lat": 20.15101,
    "lng": 85.672707,
    "desc": "Main entrance of the campus",
    "where": "Argul entrance road"
  },
  {
    "id": "main-building",
    "name": "Main Building",
    "category": "academic",
    "lat": 20.148644,
    "lng": 85.671387,
    "desc": "Administrative block and offices",
    "where": "Centre of campus"
  },
  {
    "id": "central-library",
    "name": "Central Library",
    "category": "academic",
    "lat": 20.148301,
    "lng": 85.671065,
    "desc": "Central library and reading halls",
    "where": "Inside the library circle"
  },
  {
    "id": "auditorium",
    "name": "Auditorium",
    "category": "venue",
    "lat": 20.1496,
    "lng": 85.671215,
    "desc": "Main stage for big events and talks",
    "where": "Next to the Main Building"
  },
  {
    "id": "sac",
    "name": "Student Activity Center",
    "category": "venue",
    "lat": 20.151806,
    "lng": 85.665894,
    "desc": "Clubs, workshops and indoor events",
    "where": "Near the basketball courts"
  },
  {
    "id": "football-ground",
    "name": "Football Ground",
    "category": "venue",
    "lat": 20.150608,
    "lng": 85.66467,
    "desc": "Open ground for sports and concerts",
    "where": "West side of campus"
  },
  {
    "id": "sbs",
    "name": "School of Basic Sciences",
    "category": "academic",
    "lat": 20.149711,
    "lng": 85.677577,
    "desc": "Lecture halls used for competitions",
    "where": "Academic area"
  },
  {
    "id": "lhc",
    "name": "Pushpagiri Learning Hall Complex",
    "category": "academic",
    "lat": 20.146559,
    "lng": 85.67364,
    "desc": "Classrooms and seminar halls",
    "where": "South of the Main Building"
  },
  {
    "id": "mhr",
    "name": "Mahanadi Hall of Residence",
    "category": "hostels",
    "lat": 20.148876,
    "lng": 85.665208,
    "desc": "Boys hostel",
    "where": "Beside the MHR ground"
  },
  {
    "id": "bhr",
    "name": "Brahmaputra Hall of Residence",
    "category": "hostels",
    "lat": 20.148241,
    "lng": 85.663243,
    "desc": "Boys hostel",
    "where": "West residential zone"
  },
  {
    "id": "shr",
    "name": "Subarnarekha Hall of Residence",
    "category": "hostels",
    "lat": 20.153407,
    "lng": 85.666173,
    "desc": "Hostel",
    "where": "North residential zone"
  },
  {
    "id": "canteen",
    "name": "Canteen",
    "category": "food",
    "lat": 20.148482,
    "lng": 85.662946,
    "desc": "Meals and snacks",
    "where": "Near the east gate side"
  },
  {
    "id": "nescafe",
    "name": "Nescafe",
    "category": "food",
    "lat": 20.150265,
    "lng": 85.668072,
    "desc": "Coffee and quick bites",
    "where": "Near the Student Activity Center"
  },
  {
    "id": "dominos",
    "name": "Domino's Pizza",
    "category": "food",
    "lat": 20.14811,
    "lng": 85.665359,
    "desc": "Pizza takeout",
    "where": "IIT Over Bridge Rd"
  },
  {
    "id": "health-center",
    "name": "Sanjeevan Health Center",
    "category": "essential",
    "lat": 20.147909,
    "lng": 85.660766,
    "desc": "Medical help on campus",
    "where": "West of the football ground"
  },
  {
    "id": "atm",
    "name": "Bank / ATM",
    "category": "essential",
    "lat": 20.152813,
    "lng": 85.663963,
    "desc": "Cash withdrawal",
    "where": "Old shopping complex"
  }
];

const CATEGORIES = {
  "academic": {
    "label": "Academic",
    "icon": "🏛️",
    "color": "#2b2d42"
  },
  "hostels": {
    "label": "Hostels",
    "icon": "🏠",
    "color": "#2b2d42"
  },
  "food": {
    "label": "Food",
    "icon": "🍴",
    "color": "#b4541a"
  },
  "venue": {
    "label": "Event venues",
    "icon": "🎤",
    "color": "#6b3fa0"
  },
  "essential": {
    "label": "Essentials",
    "icon": "➕",
    "color": "#b3261e"
  }
};
