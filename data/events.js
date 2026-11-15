// ─────────────────────────────────────────────────────────────────────────────
// California Athletic Academy — Event Configuration
// Add a new event here and it automatically appears everywhere on the site.
// No other files need to be edited.
// ─────────────────────────────────────────────────────────────────────────────

export const events = [
  {
    // ── Identity ──────────────────────────────────────────────────────────────
    id:       "clinic-nov-2026",
    slug:     "clinic",                          // → californiaathleticacademy.com/clinic
    name:     "Girls Basketball Skills Clinic",
    subtitle: "Free Community Event",
    badge:    "100% Free — No Cost to Attend",

    // ── Date & Location ───────────────────────────────────────────────────────
    date:        "2026-11-01",                   // ISO — used for sorting / expiry
    displayDate: "Sunday, November 1, 2026",
    location:    "Rowland High School Gymnasium",
    locationDetail: "Rowland Heights, CA",

    // ── Feature Toggles (flip without touching any other file) ───────────────
    allowRSVP:        true,
    allowFundraising: true,
    allowMerch:       false,                     // flip when Printful is connected

    // ── Sessions ──────────────────────────────────────────────────────────────
    sessions: [
      {
        id:    "s1",
        label: "Session 1",
        grade: "Grades 4th – 8th",
        time:  "10:00 AM – 12:00 PM",
      },
      {
        id:    "s2",
        label: "Session 2",
        grade: "High School Division",
        time:  "12:00 PM – 2:00 PM",
      },
    ],

    // ── Fees (0 = free) ───────────────────────────────────────────────────────
    fees: {
      registration:     0,
      earlyBird:        null,   // e.g. 50  — set a number to enable
      earlyBirdDeadline: null,  // e.g. "2026-10-15"
      stripeLink:       null,   // Stripe Payment Link for paid events
    },

    // ── Fundraising ───────────────────────────────────────────────────────────
    fundraising: {
      goal:        500,
      amounts:     [25, 50, 100],
      // Stripe Payment Link — custom amount, min $1, preset $25
      // Currently sandbox/test mode. Replace with live link when ready.
      stripeLink:  "https://buy.stripe.com/test_7sY4gA6pR85kauWaVggUM04",
      heading:     "Support California Athletic Academy",
      description: "Help cover training costs, gear, and clinic fees for our athletes. Every contribution makes a difference.",
    },

    // ── Merch (populate when Printful is ready) ───────────────────────────────
    merch: {
      items: [
        // { name: "CAA Hoodie", price: 45, printfulId: "", image: "" },
        // { name: "CAA Cap",    price: 22, printfulId: "", image: "" },
      ],
    },

    // ── Notifications ─────────────────────────────────────────────────────────
    emailTo: "Quentincarr@gmail.com",
  },

  // ── CO-ED TRAINING — 1-DAY PASS ─────────────────────────────────────────────

  {
    id: "coed-nov-15", slug: "coed-nov-15",
    name: "1-Day Pass",
    subtitle: "Sunday, November 15th",
    badge: "$50 / Session",
    date: "2026-11-15", displayDate: "Sunday, November 15, 2026",
    location: "Rowland High School Gymnasium", locationDetail: "Rowland Heights, CA",
    allowRSVP: true, allowFundraising: false, allowMerch: false,
    sessions: [
      { id: "s1", label: "Session 1", grade: "Grades 4th – 12th", time: "10:00 AM – 12:00 PM" },
      { id: "s2", label: "Session 2", grade: "Grades 4th – 12th", time: "12:00 PM – 2:00 PM" },
    ],
    fees: { registration: 50, earlyBird: null, earlyBirdDeadline: null, stripeLink: "https://buy.stripe.com/6oU28rdNU5fGgjK9XS1B604" },
    fundraising: null, merch: { items: [] },
    emailTo: "qcarr@rowlandschools.org",
  },

  {
    id: "coed-nov-22", slug: "coed-nov-22",
    name: "1-Day Pass",
    subtitle: "Sunday, November 22nd",
    badge: "$50 / Session",
    date: "2026-11-22", displayDate: "Sunday, November 22, 2026",
    location: "Rowland High School Gymnasium", locationDetail: "Rowland Heights, CA",
    allowRSVP: true, allowFundraising: false, allowMerch: false,
    sessions: [
      { id: "s1", label: "Session 1", grade: "Grades 4th – 12th", time: "10:00 AM – 12:00 PM" },
      { id: "s2", label: "Session 2", grade: "Grades 4th – 12th", time: "12:00 PM – 2:00 PM" },
    ],
    fees: { registration: 50, earlyBird: null, earlyBirdDeadline: null, stripeLink: "https://buy.stripe.com/6oU28rdNU5fGgjK9XS1B604" },
    fundraising: null, merch: { items: [] },
    emailTo: "qcarr@rowlandschools.org",
  },

  {
    id: "coed-nov-29", slug: "coed-nov-29",
    name: "1-Day Pass",
    subtitle: "Sunday, November 29th",
    badge: "$50 / Session",
    date: "2026-11-29", displayDate: "Sunday, November 29, 2026",
    location: "Rowland High School Gymnasium", locationDetail: "Rowland Heights, CA",
    allowRSVP: true, allowFundraising: false, allowMerch: false,
    sessions: [
      { id: "s1", label: "Session 1", grade: "Grades 4th – 12th", time: "10:00 AM – 12:00 PM" },
      { id: "s2", label: "Session 2", grade: "Grades 4th – 12th", time: "12:00 PM – 2:00 PM" },
    ],
    fees: { registration: 50, earlyBird: null, earlyBirdDeadline: null, stripeLink: "https://buy.stripe.com/6oU28rdNU5fGgjK9XS1B604" },
    fundraising: null, merch: { items: [] },
    emailTo: "qcarr@rowlandschools.org",
  },

  {
    id: "coed-dec-6", slug: "coed-dec-6",
    name: "1-Day Pass",
    subtitle: "Sunday, December 6th",
    badge: "$50 / Session",
    date: "2026-12-06", displayDate: "Sunday, December 6, 2026",
    location: "Rowland High School Gymnasium", locationDetail: "Rowland Heights, CA",
    allowRSVP: true, allowFundraising: false, allowMerch: false,
    sessions: [
      { id: "s1", label: "Session 1", grade: "Grades 4th – 12th", time: "10:00 AM – 12:00 PM" },
      { id: "s2", label: "Session 2", grade: "Grades 4th – 12th", time: "12:00 PM – 2:00 PM" },
    ],
    fees: { registration: 50, earlyBird: null, earlyBirdDeadline: null, stripeLink: "https://buy.stripe.com/6oU28rdNU5fGgjK9XS1B604" },
    fundraising: null, merch: { items: [] },
    emailTo: "qcarr@rowlandschools.org",
  },

  {
    id: "coed-dec-13", slug: "coed-dec-13",
    name: "1-Day Pass",
    subtitle: "Sunday, December 13th",
    badge: "$50 / Session",
    date: "2026-12-13", displayDate: "Sunday, December 13, 2026",
    location: "Rowland High School Gymnasium", locationDetail: "Rowland Heights, CA",
    allowRSVP: true, allowFundraising: false, allowMerch: false,
    sessions: [
      { id: "s1", label: "Session 1", grade: "Grades 4th – 12th", time: "10:00 AM – 12:00 PM" },
      { id: "s2", label: "Session 2", grade: "Grades 4th – 12th", time: "12:00 PM – 2:00 PM" },
    ],
    fees: { registration: 50, earlyBird: null, earlyBirdDeadline: null, stripeLink: "https://buy.stripe.com/6oU28rdNU5fGgjK9XS1B604" },
    fundraising: null, merch: { items: [] },
    emailTo: "qcarr@rowlandschools.org",
  },

  {
    id: "coed-dec-20", slug: "coed-dec-20",
    name: "1-Day Pass",
    subtitle: "Sunday, December 20th",
    badge: "$50 / Session",
    date: "2026-12-20", displayDate: "Sunday, December 20, 2026",
    location: "Rowland High School Gymnasium", locationDetail: "Rowland Heights, CA",
    allowRSVP: true, allowFundraising: false, allowMerch: false,
    sessions: [
      { id: "s1", label: "Session 1", grade: "Grades 4th – 12th", time: "10:00 AM – 12:00 PM" },
      { id: "s2", label: "Session 2", grade: "Grades 4th – 12th", time: "12:00 PM – 2:00 PM" },
    ],
    fees: { registration: 50, earlyBird: null, earlyBirdDeadline: null, stripeLink: "https://buy.stripe.com/6oU28rdNU5fGgjK9XS1B604" },
    fundraising: null, merch: { items: [] },
    emailTo: "qcarr@rowlandschools.org",
  },

  {
    id: "coed-dec-27", slug: "coed-dec-27",
    name: "1-Day Pass",
    subtitle: "Sunday, December 27th",
    badge: "$50 / Session",
    date: "2026-12-27", displayDate: "Sunday, December 27, 2026",
    location: "Rowland High School Gymnasium", locationDetail: "Rowland Heights, CA",
    allowRSVP: true, allowFundraising: false, allowMerch: false,
    sessions: [
      { id: "s1", label: "Session 1", grade: "Grades 4th – 12th", time: "10:00 AM – 12:00 PM" },
      { id: "s2", label: "Session 2", grade: "Grades 4th – 12th", time: "12:00 PM – 2:00 PM" },
    ],
    fees: { registration: 50, earlyBird: null, earlyBirdDeadline: null, stripeLink: "https://buy.stripe.com/6oU28rdNU5fGgjK9XS1B604" },
    fundraising: null, merch: { items: [] },
    emailTo: "qcarr@rowlandschools.org",
  },

  {
    id: "coed-jan-3", slug: "coed-jan-3",
    name: "1-Day Pass",
    subtitle: "Sunday, January 3rd",
    badge: "$50 / Session",
    date: "2027-01-03", displayDate: "Sunday, January 3, 2027",
    location: "Rowland High School Gymnasium", locationDetail: "Rowland Heights, CA",
    allowRSVP: true, allowFundraising: false, allowMerch: false,
    sessions: [
      { id: "s1", label: "Session 1", grade: "Grades 4th – 12th", time: "10:00 AM – 12:00 PM" },
      { id: "s2", label: "Session 2", grade: "Grades 4th – 12th", time: "12:00 PM – 2:00 PM" },
    ],
    fees: { registration: 50, earlyBird: null, earlyBirdDeadline: null, stripeLink: "https://buy.stripe.com/6oU28rdNU5fGgjK9XS1B604" },
    fundraising: null, merch: { items: [] },
    emailTo: "qcarr@rowlandschools.org",
  },

  {
    id: "coed-jan-10", slug: "coed-jan-10",
    name: "1-Day Pass",
    subtitle: "Sunday, January 10th",
    badge: "$50 / Session",
    date: "2027-01-10", displayDate: "Sunday, January 10, 2027",
    location: "Rowland High School Gymnasium", locationDetail: "Rowland Heights, CA",
    allowRSVP: true, allowFundraising: false, allowMerch: false,
    sessions: [
      { id: "s1", label: "Session 1", grade: "Grades 4th – 12th", time: "10:00 AM – 12:00 PM" },
      { id: "s2", label: "Session 2", grade: "Grades 4th – 12th", time: "12:00 PM – 2:00 PM" },
    ],
    fees: { registration: 50, earlyBird: null, earlyBirdDeadline: null, stripeLink: "https://buy.stripe.com/6oU28rdNU5fGgjK9XS1B604" },
    fundraising: null, merch: { items: [] },
    emailTo: "qcarr@rowlandschools.org",
  },

  // ── ADD FUTURE EVENTS BELOW ─────────────────────────────────────────────────
  // {
  //   id:       "camp-spring-2027",
  //   slug:     "camp",
  //   name:     "Spring Training Camp",
  //   subtitle: "Competitive Skills Development",
  //   badge:    "Limited Enrollment",
  //   date:     "2027-03-15",
  //   displayDate: "Sunday, March 15, 2027",
  //   location: "Rowland High School Gymnasium",
  //   locationDetail: "Rowland Heights, CA",
  //   allowRSVP:        true,
  //   allowFundraising: true,
  //   allowMerch:       true,
  //   sessions: [
  //     { id: "s1", label: "Full Day", grade: "Grades 6th – 12th", time: "9:00 AM – 4:00 PM" },
  //   ],
  //   fees: {
  //     registration:      75,
  //     earlyBird:         50,
  //     earlyBirdDeadline: "2027-02-15",
  //     stripeLink:        "https://buy.stripe.com/...",
  //   },
  //   fundraising: {
  //     goal:        250,
  //     amounts:     [50, 100, 150],
  //     stripeLink:  "https://buy.stripe.com/...",
  //     heading:     "Help Send an Athlete to Camp",
  //     description: "Contributions go toward camp fees and gear for athletes who need support.",
  //   },
  //   merch: { items: [] },
  //   emailTo: "Quentincarr@gmail.com",
  // },
];

// ─────────────────────────────────────────────────────────────────────────────
// Helpers (used by API functions — do not edit)
// ─────────────────────────────────────────────────────────────────────────────

export function getEventBySlug(slug) {
  return events.find(e => e.slug === slug) || null;
}

export function getEventById(id) {
  return events.find(e => e.id === id) || null;
}

export function getUpcomingEvents() {
  // Compare ISO date strings (YYYY-MM-DD) so today's events stay visible
  // until the end of the day, not just until midnight.
  const today = new Date().toISOString().slice(0, 10);
  return events
    .filter(e => e.date >= today)
    .sort((a, b) => new Date(a.date) - new Date(b.date));
}
