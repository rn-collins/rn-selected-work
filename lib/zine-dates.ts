// When a zine's card shows on /links. The card can merge days early and stays hidden until its time, so nobody has to
// merge at the right minute. /links re-renders hourly (revalidate = 3600), so set the time at least an hour before
// the post goes out. Say it out loud posts January 6, 2027 at 10:30 HST; its card shows from 8:00 HST.
export const SAY_IT_OUT_LOUD_OPENS = "2027-01-06T08:00:00-10:00";
export const zineOpen = (opens: string, now = new Date()) => now.getTime() >= Date.parse(opens);
