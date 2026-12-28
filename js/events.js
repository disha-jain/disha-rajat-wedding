/* ============================================================
   WEDDING EVENTS — single source of truth for the schedule.
   *** THIS IS THE FILE TO EDIT when dates, times, venues,
   *** dress codes, color palettes, notes, or tags change. ***
   the single-page home.html (events + rsvp sections) reads from here, so one edit
   updates every page.

   Tags control visibility: an event is shown to a guest if ANY of
   the event's tags matches ANY of the guest's (or family's) tags.
   Set `rsvp: false` on an event to keep it on the schedule while
   hiding it from the RSVP form.
   Set `hideForTags: [...]` on an event to hide it from guests who
   carry any of those tags, even if another tag would show it — e.g.
   hotel check-in/out is hidden from Jaipur locals.
   Tag vocabulary (keep it consistent, no apostrophes):
     india-guest  – invited to the India celebrations
     us-guest     – invited to the Virginia reception
     bride-side   – Disha-specific events
     groom-side   – Rajat-specific events
     jaipur-local – lives in Jaipur; hidden from hotel check-in/out
   Add your own (e.g. family-only, wedding-only) and assign them to
   guests via the admin CSV upload.
   ============================================================ */

const WEDDING_EVENTS = [
  // ---------------- Day 1 — March 13, Chomu Palace ----------------
  {
    id: 'welcome-lunch',
    title: 'Welcome Lunch & Mehendi',
    date: '2027-03-13',
    dateLabel: 'Day 1 — March 13, 2027',
    time: '12:00 PM – 2:30 PM',
    venue: 'Chomu Palace',
    venueDetail: '',            // EDIT ME — e.g. 'Main Courtyard'
    dressCode: 'Sunset colors',   // EDIT ME — e.g. 'Festive Indian wear'
    palette: ['#F0A8A0', '#E7583E', '#E38322', '#F2C79C', '#166963'], // EDIT ME — swatch colors shown with the dress code
    notes: '',                  // EDIT ME — anything guests should know
    tags: ['india-guest'],
    icon: '🤲🏽'
  },
  {
    id: 'tel-baan',
    title: 'Disha Tel Baan',
    date: '2027-03-13',
    dateLabel: 'Day 1 — March 13, 2027',
    time: '3:00 PM – 4:30 PM',
    venue: 'Chomu Palace',
    venueDetail: '',            // EDIT ME
    dressCode: '',              // EDIT ME
    notes: '',
    tags: ['bride-side'],
    rsvp: false,                // shown on the schedule, hidden from the RSVP form
    icon: '🌻'
  },
  {
    id: 'hotel-check-in',
    title: 'Hotel Check-in',
    date: '2027-03-13',
    dateLabel: 'Day 1 — March 13, 2027',
    time: '4:00 PM',
    venue: 'Chomu Palace',
    venueDetail: '',            // EDIT ME
    dressCode: '',              // EDIT ME
    notes: '',
    tags: ['india-guest'],
    rsvp: false,                // shown on the schedule, hidden from the RSVP form
    hideForTags: ['jaipur-local'], // Jaipur locals don't need a hotel room
    icon: '🛎️'
  },
  {
    id: 'high-tea',
    title: 'High Tea',
    date: '2027-03-13',
    dateLabel: 'Day 1 — March 13, 2027',
    time: '4:00 PM – 6:00 PM',
    venue: 'Chomu Palace',
    venueDetail: '',            // EDIT ME
    dressCode: '',              // EDIT ME
    notes: '',
    tags: ['india-guest'],
    rsvp: false,                // shown on the schedule, hidden from the RSVP form
    icon: '🫖'
  },
  {
    id: 'sangeet',
    title: 'Sangeet',
    date: '2027-03-13',
    dateLabel: 'Day 1 — March 13, 2027',
    time: '7:00 PM – 11:00 PM',
    venue: 'Chomu Palace',
    venueDetail: '',            // EDIT ME
    dressCode: 'Festive Glamour & Shine (Lehengas, Anarkalis, Bandhgalas, or glamorous Western cocktail attire)',
    notes: '',
    tags: ['india-guest'],
    icon: '🎶'
  },

  // ---------------- Day 2 — March 14, Chomu Palace ----------------
  {
    id: 'gaur-puja',
    title: 'Gaur Puja',
    date: '2027-03-14',
    dateLabel: 'Day 2 — March 14, 2027',
    time: '9:00 AM – 9:30 AM',
    venue: 'Chomu Palace',
    venueDetail: '',            // EDIT ME
    dressCode: '',              // EDIT ME
    notes: '',
    tags: ['bride-side'],
    rsvp: false,                // shown on the schedule, hidden from the RSVP form
    icon: '🙏'
  },
  {
    id: 'tel-haldi',
    title: 'Rajat Tel Haldi',
    date: '2027-03-14',
    dateLabel: 'Day 2 — March 14, 2027',
    time: '9:00 AM – 9:30 AM',
    venue: 'Chomu Palace',
    venueDetail: '',            // EDIT ME
    dressCode: '',              // EDIT ME
    notes: 'Parallel activity',
    tags: ['groom-side'],
    rsvp: false,                // shown on the schedule, hidden from the RSVP form
    icon: '🌼'
  },
  {
    id: 'phoolon-haldi',
    title: 'Phoolon Ki Haldi & Lunch',
    date: '2027-03-14',
    dateLabel: 'Day 2 — March 14, 2027',
    time: '11:30 AM – 2:30 PM',
    venue: 'Chomu Palace',
    venueDetail: '',            // EDIT ME
    dressCode: 'Shades of yellow',
    palette: ['#F0B402', '#FDC52E', '#FED360', '#FEE193', '#FEEFC6'],
    notes: '',
    tags: ['india-guest'],
    icon: '🌸'
  },
  {
    id: 'high-tea-2',
    title: 'High Tea',
    date: '2027-03-14',
    dateLabel: 'Day 2 — March 14, 2027',
    time: '4:00 PM – 6:00 PM',
    venue: 'Chomu Palace',
    venueDetail: '',            // EDIT ME
    dressCode: '',              // EDIT ME
    notes: '',
    tags: ['india-guest'],
    rsvp: false,                // shown on the schedule, hidden from the RSVP form
    icon: '🫖'
  },
  {
    id: 'sehra-bandi',
    title: 'Sehra Bandi',
    date: '2027-03-14',
    dateLabel: 'Day 2 — March 14, 2027',
    time: '6:00 PM',
    venue: 'Chomu Palace',
    venueDetail: '',            // EDIT ME
    dressCode: '',              // EDIT ME
    notes: '',
    tags: ['groom-side'],
    icon: '👳🏽',
    rsvp: false               // No RSVP needed for Sehra Bandi (2026-11-26)
  },
  {
    id: 'baarat',
    title: 'Baarat',
    date: '2027-03-14',
    dateLabel: 'Day 2 — March 14, 2027',
    time: '6:30 PM',
    venue: 'Chomu Palace',
    venueDetail: '',            // EDIT ME
    dressCode: '',              // EDIT ME
    notes: '',
    tags: ['groom-side'],
    rsvp: false,                // shown on the schedule, hidden from the RSVP form
    icon: '🥁'
  },
  {
    id: 'shaadi',
    title: 'Shaadi',
    date: '2027-03-14',
    dateLabel: 'Day 2 — March 14, 2027',
    time: '7:00 PM – 11:00 PM',
    venue: 'Chomu Palace',
    venueDetail: '',            // EDIT ME
    dressCode: 'Traditional Indian Formal (Sarees, Lehengas, Sherwanis)',
    notes: '',                  // EDIT ME — anything guests should know
    tags: ['india-guest'],
    icon: '💍',
    parts: [                    // sub-events shown on the schedule; RSVP stays a single row
      { time: '7:00 PM', title: 'Varmala', icon: '💐' },
      { time: '7:30 PM – 9:30 PM', title: 'Reception', icon: '🥂' },
      { time: '9:45 PM – 10:40 PM', title: 'Pheras', icon: '🔥' },
      { time: '11:00 PM', title: 'Vidai', icon: '🧳' }
    ]
  },

  // ---------------- March 15 — Check-out, Chomu Palace ----------------
  {
    id: 'hotel-check-out',
    title: 'Hotel Check-out',
    date: '2027-03-15',
    dateLabel: 'March 15, 2027',
    time: '10:00 AM',
    venue: 'Chomu Palace',
    venueDetail: '',            // EDIT ME
    dressCode: '',              // EDIT ME
    notes: '',
    tags: ['india-guest'],
    rsvp: false,                // shown on the schedule, hidden from the RSVP form
    hideForTags: ['jaipur-local'], // Jaipur locals don't need a hotel room
    icon: '🔑'
  },

  // ---------------- March 27 — Virginia ----------------
  {
    id: 'virginia-reception',
    title: 'Reception',
    date: '2027-03-27',
    dateLabel: 'March 27, 2027',
    time: '6:00 PM – 12:00 AM', // EDIT ME
    venue: 'The Bellevue',
    venueDetail: 'Chantilly, Virginia',  // EDIT ME
    dressCode: 'Sparkling Indian Formal or Western Black-Tie',
    notes: '',
    tags: ['us-guest'],
    icon: '🥂'
  }
];

/* RSVP deadline (YYYY-MM-DD). The guest site reads this — the "Edit RSVP"
   button on the thank-you screen disappears one day after this date, and the
   RSVP section renders it. Change it here once and every page follows. */
const RSVP_DEADLINE = '2027-01-02';

/* US-only guests (invited to the Virginia reception but not to India) get
   a later deadline: January 31. deadlineForTags() in home.html picks the
   right one per guest. */
const RSVP_DEADLINE_US_ONLY = '2027-01-31';

/* Render an event's color palette as a row of small swatches.
   Used after the dress-code line wherever events are listed. */
function renderPalette(e) {
  if (!e || !Array.isArray(e.palette) || !e.palette.length) return '';
  const swatches = e.palette
    .filter(c => /^#[0-9a-fA-F]{6}$/.test(String(c).trim()))
    .map(c => `<span class="palette-swatch" style="background:${String(c).trim()}"></span>`)
    .join('');
  if (!swatches) return '';
  return `<span class="palette-swatches" aria-label="Dress code color palette">${swatches}</span>`;
}

/* Events visible to a guest with the given tags (any tag overlap),
   with two guardrails: a side-specific event (tagged bride-side or
   groom-side) is never shown to a guest who carries no side tag at all —
   even if some other tag would overlap — and an event's hideForTags
   hides it from a guest carrying any of those tags, even if another
   tag would show it. */
function eventsForTags(tags) {
  const set = new Set((tags || []).map(t => String(t).toLowerCase()));
  const guestSide = set.has('bride-side') || set.has('groom-side');
  return WEDDING_EVENTS.filter(e => {
    const eTags = (e.tags || []).map(t => String(t).toLowerCase());
    const eventSide = eTags.includes('bride-side') || eTags.includes('groom-side');
    if (eventSide && !guestSide) return false;
    /* Side-specific events are India events: a US-only guest (us-guest
       without india-guest) must not see them via their side tag alone. */
    if (eventSide && !eTags.includes('us-guest') && set.has('us-guest') && !set.has('india-guest')) return false;
    const hiddenFor = (e.hideForTags || []).map(t => String(t).toLowerCase());
    if (hiddenFor.some(t => set.has(t))) return false;
    return eTags.some(t => set.has(t));
  });
}

/* Group events by date, preserving order. Returns [{dateLabel, events:[...]}] */
function groupEventsByDate(events) {
  const groups = [];
  const byDate = new Map();
  events.forEach(e => {
    if (!byDate.has(e.date)) {
      const g = { date: e.date, dateLabel: e.dateLabel, events: [] };
      byDate.set(e.date, g);
      groups.push(g);
    }
    byDate.get(e.date).events.push(e);
  });
  return groups;
}
