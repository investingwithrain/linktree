// Christmas 2026 card on the links page: which version shows when.
// All times are Hong Kong time (UTC+8), written here in UTC.
//
//   vip      now → Thu 17 Dec 20:30   join the VIP list
//   vipnight Thu 17 Dec 20:30 → Fri 18 Dec 09:30   list closed, public opens Fri 09:30
//   sale     Fri 18 Dec 09:30 → Sat 26 Dec 00:00   the sale, with price and deadline
//   lastday  Sat 26 Dec 00:00 → 23:59   final day, ends tonight
//   off      from Sun 27 Dec 00:00   card removed
//
// Add ?xmas=vip|vipnight|sale|lastday|off in front of the # to preview a
// phase, e.g. https://links.investingwithrain.com/?xmas=sale#/

export const XMAS_TIMES = {
  vipDayStart: Date.UTC(2026, 11, 16, 16, 0), // Thu 17 Dec 00:00 HKT
  vipClose: Date.UTC(2026, 11, 17, 11, 39), // Thu 17 Dec 19:39 HKT (VIP email went out early; was 20:30)
  publicOpen: Date.UTC(2026, 11, 18, 1, 30), // Fri 18 Dec 09:30 HKT
  shortDeadline: Date.UTC(2026, 11, 20, 16, 0), // Mon 21 Dec 00:00 HKT
  eveOfLastDay: Date.UTC(2026, 11, 24, 16, 0), // Fri 25 Dec 00:00 HKT ("明晚 23:59")
  lastDay: Date.UTC(2026, 11, 25, 16, 0), // Sat 26 Dec 00:00 HKT
  saleEnd: Date.UTC(2026, 11, 26, 16, 0), // Sun 27 Dec 00:00 HKT
};

const PREVIEW_PHASES = ["vip", "vipnight", "sale", "lastday", "off"];

export function previewPhase() {
  const value = new URLSearchParams(window.location.search).get("xmas");
  return PREVIEW_PHASES.includes(value) ? value : null;
}

export function xmasPhase(now = Date.now()) {
  const t = XMAS_TIMES;
  if (now < t.vipClose) return "vip";
  if (now < t.publicOpen) return "vipnight";
  if (now < t.lastDay) return "sale";
  if (now < t.saleEnd) return "lastday";
  return "off";
}

// The next moment the card's wording changes, so an open page updates itself.
export function nextChange(now = Date.now()) {
  return Object.values(XMAS_TIMES)
    .filter((time) => time > now)
    .sort((a, b) => a - b)[0];
}
