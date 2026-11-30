import { useEffect, useState } from "react";
import hostPhoto from "/rainishere_s.png";

// How a card's image is framed:
//   circle — the host photo: a plain circle, nothing around it. Every such
//            card shows the same picture as the top of the page, whatever
//            image the card has, so the host never appears in two crops.
//   tile   — a logo or icon: the card's own image on a small white tile so
//            it stays legible
//
// A card can set this itself in the admin page ("Image shape"). When it is
// left on Auto, partner cards get a tile, and cards for our own site get the
// host photo unless their picture turns out to be an icon with a transparent
// background (for example the graduation cap), which gets a tile instead.

const kindCache = new Map();

// A circular photo inside a square file is about a fifth transparent
// (the corners); an icon drawn on a transparent background is far more.
const ICON_TRANSPARENT_SHARE = 0.43;

async function detectKind(url) {
  const response = await fetch(url, { mode: "cors" });
  if (!response.ok) throw new Error("image request failed");
  const bitmap = await createImageBitmap(await response.blob());
  const size = 16;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  context.drawImage(bitmap, 0, 0, size, size);
  const { data } = context.getImageData(0, 0, size, size);
  let clear = 0;
  for (let i = 3; i < data.length; i += 4) {
    if (data[i] < 32) clear += 1;
  }
  return clear / (size * size) > ICON_TRANSPARENT_SHARE ? "icon" : "photo";
}

// "pending" until the card's image has been checked, so a card never shows
// the host photo for a moment and then swaps to its icon.
function useImageKind(url, enabled) {
  const [, refresh] = useState(0);

  useEffect(() => {
    if (!enabled || !url || kindCache.has(url)) return undefined;
    let cancelled = false;
    detectKind(url)
      .catch(() => {
        // The host does not allow the check, or the image is missing: treat
        // it as a photo.
        return "photo";
      })
      .then((result) => {
        kindCache.set(url, result);
        if (!cancelled) refresh((n) => n + 1);
      });
    return () => {
      cancelled = true;
    };
  }, [url, enabled]);

  if (!enabled || !url) return "photo";
  return kindCache.get(url) || "pending";
}

function Thumb({ item, ownSite, large = false, lazy = true }) {
  const choice = item.imgStyle === "circle" || item.imgStyle === "tile" ? item.imgStyle : "auto";
  const kind = useImageKind(item.img, choice === "auto" && ownSite);

  let shape = choice;
  if (choice === "auto") {
    shape = ownSite && kind !== "icon" ? "circle" : "tile";
  }

  const className =
    "lt-thumb" +
    (shape === "circle" ? " lt-thumb-face" : "") +
    (large ? " lt-thumb-lg" : "");

  return (
    <span className={className}>
      {kind === "pending" ? null : (
        <img
          src={shape === "circle" ? hostPhoto : item.img}
          alt=""
          loading={lazy ? "lazy" : undefined}
        />
      )}
    </span>
  );
}

export default Thumb;
