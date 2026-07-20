const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/** The next N months starting from next month, for the move-in select. */
export function upcomingMonths(count = 9, from = new Date()) {
  const out = [];
  for (let i = 1; i <= count; i += 1) {
    const d = new Date(from.getFullYear(), from.getMonth() + i, 1);
    out.push(`${MONTHS[d.getMonth()]} ${d.getFullYear()}`);
  }
  return out;
}

/** Used in the final CTA headline so it never goes stale. */
export function nextIntakeMonth(from = new Date()) {
  return upcomingMonths(1, from)[0];
}
