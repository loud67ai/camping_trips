/* The one trips list that drives the trip menu (index.html). To add a trip, add one entry here.
   Upcoming vs. Past is decided by today's date against start/end, so nothing needs editing after a trip ends.
   url is relative to the site root so it works locally and on GitHub Pages. */
window.TRIPS = [
  {
    id: 'winter-loop-original',
    label: 'Trip 1',
    start: '2026-12-25',
    end: '2027-01-02',
    description: 'Winter Loop, Texas & Gulf Coast — Option 1: Original plan',
    url: 'master-plan-2026.html'
  },
  {
    id: 'winter-loop-updated',
    label: 'Trip 2',
    start: '2026-12-25',
    end: '2027-01-02',
    description: 'Winter Loop, Texas & Gulf Coast — Option 2: Updated plan',
    url: 'v2/'
  }
];
