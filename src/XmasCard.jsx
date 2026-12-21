import { useEffect, useState } from "react";
import ReactGA from "react-ga4";
import "./XmasCard.css";
import ExtLink from "./ExtLink.jsx";
import santaHead from "/xmas/rain-santa-head.webp";
import { XMAS_TIMES, nextChange, previewPhase, xmasPhase } from "./xmasPhase";

// Tracked links from the Christmas plan. They already carry utm_ params, so
// tracking.js leaves them as they are.
const TRACKING = "utm_source=links&utm_content=card";
const VIP_URL = `https://www.investingwithrain.com/xmas-vip?${TRACKING}`;
const SALE_URL = `https://www.investingwithrain.com/all-access?${TRACKING}`;

const PRICE = "全套三個課程 HK$4,880（原價 HK$11,360）";

function content(phase, now) {
  if (phase === "vip") {
    return {
      url: VIP_URL,
      badge:
        now >= XMAS_TIMES.vipDayStart
          ? "VIP 名單今晚 8:30 截止 ⏰"
          : "VIP 名單 12 月 17 日晚上 8:30 截止",
      eyebrow: "聖誕優惠 12 月 18 日公開",
      title: "加入聖誕 VIP 名單",
      points: ["12 月 17 日晚上 8:30 早一晚報名", "觀看期加倍至 24 個月"],
      cta: "加入 VIP 名單",
    };
  }
  if (phase === "vipnight") {
    return {
      url: VIP_URL,
      badge: "VIP 名單已截止",
      eyebrow: "聖誕優惠",
      title: "12 月 18 日早上 9:30 公開",
      points: [PRICE],
      cta: "查看詳情",
    };
  }
  if (phase === "sale") {
    return {
      url: SALE_URL,
      badge:
        now >= XMAS_TIMES.eveOfLastDay
          ? "優惠至明晚 23:59"
          : now >= XMAS_TIMES.shortDeadline
            ? "優惠至星期六 23:59"
            : "優惠至 12 月 26 日（星期六）23:59",
      eyebrow: "聖誕優惠開始了～",
      title: "全套三個課程 HK$4,880",
      note: "原價 HK$11,360",
      points: ["兩個投資課程＋《財務自由實戰藍圖》"],
      cta: "查看聖誕優惠",
    };
  }
  if (phase === "lastday") {
    return {
      url: SALE_URL,
      badge: "優惠至今晚 23:59 ⏰",
      eyebrow: "聖誕優惠最後一天",
      title: "全套三個課程 HK$4,880",
      note: "原價 HK$11,360",
      points: ["兩個投資課程＋《財務自由實戰藍圖》"],
      cta: "查看聖誕優惠",
    };
  }
  return null;
}

// Re-renders when the next phase or wording change is due, so a page left
// open across 20:30 on Thursday switches by itself.
function useNow() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const next = nextChange(now);
    if (!next) return undefined;
    // setTimeout overflows past ~24.8 days; wake up early and check again.
    const wait = Math.min(next - Date.now() + 500, 2 ** 31 - 1);
    const timer = setTimeout(() => setNow(Date.now()), Math.max(wait, 0));
    return () => clearTimeout(timer);
  }, [now]);
  return now;
}

const Star = () => (
  <svg className="xc-star" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="currentColor"
      d="M12 2.5l2.7 6 6.6.7-5 4.4 1.4 6.5L12 16.8 6.3 20.1l1.4-6.5-5-4.4 6.6-.7z"
    />
  </svg>
);

const Check = () => (
  <svg className="xc-check" viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M5 12.5l4.2 4.2L19 7"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

function XmasCard({ page }) {
  const now = useNow();
  const phase = previewPhase() || xmasPhase(now);
  const card = content(phase, now);
  if (!card) return null;

  const trackClick = () => {
    ReactGA.event({
      category: "User Click Link",
      action: "User Click Link - " + page,
      label: card.url,
    });
  };

  return (
    <ExtLink
      className={`xc xc-${phase}`}
      href={card.url}
      onClick={trackClick}
    >
      <span className="xc-snow" aria-hidden="true" />
      <span className="xc-badge">{card.badge}</span>
      <span className="xc-body">
        <span className="xc-text">
          <span className="xc-eyebrow">
            <Star />
            {card.eyebrow}
          </span>
          <span className="xc-title">{card.title}</span>
          {card.note ? <span className="xc-note">{card.note}</span> : null}
          <span className="xc-points">
            {card.points.map((point) => (
              <span className="xc-point" key={point}>
                <Check />
                {point}
              </span>
            ))}
          </span>
        </span>
        <img className="xc-head" src={santaHead} alt="" width="238" height="300" />
      </span>
      <span className="xc-cta">{card.cta}</span>
    </ExtLink>
  );
}

export default XmasCard;
