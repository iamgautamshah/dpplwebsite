/* Bikram Sambat dates. Every function takes a calendar day as "YYYY-MM-DD"
   and counts in UTC, so the answer never depends on the visitor's time zone
   or on daylight saving.

   Month lengths follow the published Nepali calendar; 2083 was checked
   against it month by month (1 Kartik 2083 = 18 October 2026, 1 Magh 2083 =
   15 January 2027). Later years are the expected lengths: the official
   calendar for a year is settled only shortly before it starts, so check the
   next row each Chaitra. */
const BS_START = Date.UTC(2023, 3, 14); // 1 Baisakh 2080
const BS_START_YEAR = 2080;
const BS_DATA = [
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30], // 2080
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31], // 2081
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 2082
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 2083
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31], // 2084
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31], // 2085
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 2086
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30], // 2087
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31], // 2088
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31], // 2089
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 2090
];

const NP_MONTHS = ['वैशाख', 'ज्येष्ठ', 'आषाढ', 'श्रावण', 'भाद्र', 'आश्विन', 'कार्तिक', 'मंसिर', 'पौष', 'माघ', 'फाल्गुन', 'चैत्र'];
const NP_DAYS = ['आइतबार', 'सोमबार', 'मंगलबार', 'बुधबार', 'बिहीबार', 'शुक्रबार', 'शनिबार'];
const NP_DIGITS = '०१२३४५६७८९';

export const toNepaliDigits = (n) => String(n).replace(/\d/g, (d) => NP_DIGITS[d]);

/** Today in Nepal as "YYYY-MM-DD", wherever the visitor is. */
export const nepalToday = (at = Date.now()) => new Date(at + 345 * 60000).toISOString().slice(0, 10);

const utcDay = (ymd) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ymd || '');
  return m ? Date.UTC(m[1], m[2] - 1, m[3]) : NaN;
};

/** { year, month (0–11), day }, or null outside the table. */
export function toBS(ymd) {
  let days = Math.round((utcDay(ymd) - BS_START) / 864e5);
  if (!(days >= 0)) return null;
  for (let y = 0; y < BS_DATA.length; y++) {
    for (let m = 0; m < 12; m++) {
      if (days < BS_DATA[y][m]) return { year: BS_START_YEAR + y, month: m, day: days + 1 };
      days -= BS_DATA[y][m];
    }
  }
  return null;
}

/** "मंगलबार, ७ पौष २०८३" */
export function formatBS(ymd) {
  const bs = toBS(ymd);
  return bs ? `${NP_DAYS[new Date(utcDay(ymd)).getUTCDay()]}, ${toNepaliDigits(bs.day)} ${NP_MONTHS[bs.month]} ${toNepaliDigits(bs.year)}` : '—';
}

/** "Tue, 22 Dec 2026" */
export const formatAD = (ymd) =>
  new Date(utcDay(ymd)).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
