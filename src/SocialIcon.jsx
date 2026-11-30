import {
  SiFacebook,
  SiInstagram,
  SiPatreon,
  SiTelegram,
  SiThreads,
  SiTiktok,
  SiX,
  SiYoutube,
} from "react-icons/si";

// One consistent icon per platform, chosen from the link's domain, so the
// social row looks the same whatever image was uploaded in the admin page.
// A platform that is not listed here falls back to that uploaded image.
const PLATFORMS = [
  { hosts: ["youtube.com", "youtu.be"], Icon: SiYoutube },
  { hosts: ["threads.net", "threads.com"], Icon: SiThreads },
  { hosts: ["instagram.com"], Icon: SiInstagram },
  { hosts: ["facebook.com", "fb.com"], Icon: SiFacebook },
  { hosts: ["patreon.com"], Icon: SiPatreon },
  { hosts: ["x.com", "twitter.com"], Icon: SiX },
  { hosts: ["tiktok.com"], Icon: SiTiktok },
  { hosts: ["t.me", "telegram.org"], Icon: SiTelegram },
];

const iconFor = (link) => {
  try {
    const host = new URL(link).hostname.replace(/^www\./, "");
    const match = PLATFORMS.find(({ hosts }) =>
      hosts.some((h) => host === h || host.endsWith("." + h))
    );
    return match ? match.Icon : null;
  } catch (e) {
    return null;
  }
};

function SocialIcon({ item }) {
  const Icon = iconFor(item.link);
  if (Icon) return <Icon className="lt-social-glyph" aria-hidden="true" />;
  return <img className="lt-social-img" src={item.img} alt="" />;
}

export default SocialIcon;
