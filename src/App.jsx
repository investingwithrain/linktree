import { useEffect } from "react";
import "./App.css";
import Link from "./Link.jsx";
import ExtLink from "./ExtLink.jsx";
import SocialIcon from "./SocialIcon.jsx";
import Blogs from "./blogs.jsx";
import XmasCard from "./XmasCard.jsx";
import logo from "/rainishere_s.png";
import dataLinks from "./DataLinks.json";
import social from "./Social.json";
import ReactGA from "react-ga4"; // Import ReactGA
import packageJson from "../package.json"; // Adjust the path as necessary
import { CONTENT_DOCS, useContent } from "./useContent";
import { resolveSource } from "./tracking";

ReactGA.initialize("G-CQL9ZVL151");
const App = ({ source }) => {
  // Editable via /admin; the bundled JSON is the fallback if Firestore is
  // unreachable or the doc has never been saved. One shared list for every
  // route — utm_source is appended at click time (see tracking.js).
  const { data } = useContent(CONTENT_DOCS.links, dataLinks);
  const { data: socialLinks } = useContent(CONTENT_DOCS.social, social);
  const version = packageJson.version;

  // /instagram and /thread carry their own source; every other route (just
  // "/" today) falls back to ?utm_source= on the real URL, e.g. the link
  // handed out in a YouTube description.
  const resolvedSource = resolveSource(source);

  // Send pageview with a custom path. Kept in an effect so the async content
  // load does not fire a duplicate hit on every re-render.
  useEffect(() => {
    ReactGA.send({
      hitType: "pageview",
      page: "/" + resolvedSource,
      title: "User on Linktree",
    });
  }, [resolvedSource]);

  // The dark course theme belongs to this page only; the blog, calculator and
  // admin routes keep their own look.
  useEffect(() => {
    document.documentElement.classList.add("lt-theme");
    return () => document.documentElement.classList.remove("lt-theme");
  }, []);

  return (
    <main className="lt">
      <header className="lt-header">
        <ExtLink
          className="lt-avatar"
          href="https://www.youtube.com/channel/UC7v5yfvZhs-d5opF575AEhA"
          aria-label="RainIsHere YouTube 頻道"
        >
          <img src={logo} alt="" />
        </ExtLink>
        <h1 className="lt-name">
          RainIsHere
          <svg className="lt-verified" viewBox="0 0 24 24" role="img" aria-label="官方連結頁">
            <path
              fill="currentColor"
              d="M12 2l2.4 1.8 3-.2 1 2.8 2.5 1.6-.8 2.9.8 2.9-2.5 1.6-1 2.8-3-.2L12 20l-2.4-1.8-3 .2-1-2.8-2.5-1.6.8-2.9-.8-2.9 2.5-1.6 1-2.8 3 .2z"
            />
            <path
              d="M8.5 11.2l2.4 2.4 4.6-4.8"
              fill="none"
              stroke="#0b101e"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </h1>
        <p className="lt-bio">前 Banker｜財務自由人</p>
        <nav className="lt-social" aria-label="社交平台">
          {socialLinks.map((item, index) => (
            <ExtLink
              className="lt-social-link"
              key={index}
              href={item.link}
              aria-label={item.name}
              title={item.name}
            >
              <SocialIcon item={item} />
            </ExtLink>
          ))}
        </nav>
      </header>

      <XmasCard page={resolvedSource} />
      <Blogs />
      <Link data={data} page={resolvedSource} />

      <footer className="lt-footer">
        <p className="lt-notice">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M12 3l7 3v5.5c0 4.3-2.9 8.2-7 9.5-4.1-1.3-7-5.2-7-9.5V6l7-3z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M9 12l2.2 2.2L15.2 10"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>
            以上的{data.length}
            個連結是RainIsHere的真實社交平台及獨家優惠連結，其他沒有登記的平台及連結全部屬於虛假帳戶或假平台，請大家小心騙徒喔！
          </span>
        </p>
        <p className="lt-version">v.{version}</p>
      </footer>
    </main>
  );
};

export default App;
