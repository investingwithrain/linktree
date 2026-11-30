import "./Link.css";
import ExtLink from "./ExtLink.jsx";
import Thumb from "./Thumb.jsx";
import ReactGA from "react-ga4";
import { appendUtm } from "./tracking";

// Cards that point at our own site are grouped as RainIsHere content; every
// other domain is a partner offer. Derived from the link, so the admin page
// needs no extra field for it.
const isOwnSite = (link) => {
  try {
    return new URL(link).hostname.endsWith("investingwithrain.com");
  } catch (e) {
    return false;
  }
};

const Chevron = () => (
  <svg className="lt-chevron" viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M9 5l7 7-7 7"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

function Link({ data, page }) {
  const items = Array.isArray(data) ? data.filter((item) => item?.link) : [];

  const trackClick = (url) => {
    ReactGA.event({
      category: "User Click Link",
      action: "User Click Link - " + page,
      label: url,
    });
  };

  // Tag our own destinations with utm params derived from the visitor's source.
  const hrefFor = (item) => appendUtm(item.link, page);

  // The first card in the admin list is shown as the featured card.
  const [featured, ...rest] = items;
  const own = rest.filter((item) => isOwnSite(item.link));
  const partners = rest.filter((item) => !isOwnSite(item.link));

  const row = (item, index) => {
    const url = hrefFor(item);
    return (
      <li key={item.link + index}>
        <ExtLink
          className="lt-row"
          href={url}
          onClick={() => trackClick(url)}
        >
          <Thumb item={item} ownSite={isOwnSite(item.link)} />
          <span className="lt-row-text">
            <span className="lt-row-name">
              {item.name}
              {item.badge ? <span className="lt-tag">{item.badge}</span> : null}
            </span>
            {item.description ? (
              <span className="lt-row-desc">{item.description}</span>
            ) : null}
          </span>
          <Chevron />
        </ExtLink>
      </li>
    );
  };

  if (!featured) return null;
  const featuredUrl = hrefFor(featured);

  return (
    <div className="lt-links">
      <ExtLink
        className="lt-featured"
        href={featuredUrl}
        onClick={() => trackClick(featuredUrl)}
      >
        {featured.badge ? (
          <span className="lt-featured-badge">{featured.badge}</span>
        ) : null}
        <span className="lt-featured-head">
          <Thumb
            item={featured}
            ownSite={isOwnSite(featured.link)}
            large
            lazy={false}
          />
          <span className="lt-featured-text">
            <span className="lt-featured-name">{featured.name}</span>
            {featured.description ? (
              <span className="lt-featured-desc">{featured.description}</span>
            ) : null}
          </span>
        </span>
        <span className="lt-featured-cta">
          {isOwnSite(featured.link) ? "查看詳情" : "前往連結"}
        </span>
      </ExtLink>

      {own.length > 0 && (
        <section className="lt-group" aria-labelledby="lt-own">
          <h2 id="lt-own" className="lt-group-title">
            RainIsHere 課程及內容
          </h2>
          <ul className="lt-list">{own.map(row)}</ul>
        </section>
      )}

      {partners.length > 0 && (
        <section className="lt-group" aria-labelledby="lt-partners">
          <h2 id="lt-partners" className="lt-group-title">
            合作夥伴獨家優惠
          </h2>
          <ul className="lt-list">{partners.map(row)}</ul>
        </section>
      )}
    </div>
  );
}

export default Link;
