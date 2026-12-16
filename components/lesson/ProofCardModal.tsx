"use client";

import { useEffect, useRef, useState } from "react";
import { X, Download, ArrowRight, RotateCcw, Share2 } from "lucide-react";
import Link from "next/link";
import { getTrack } from "@/data/curriculum";
import { KarvonLogo } from "@/components/KarvonLogo";

// Single fixed coordinate system shared by the on-screen preview and the
// PNG exporter, so every element scales identically regardless of modal width.
const CARD_W = 1600;
const CARD_H = 1008;

const HEADING_FONT = "'Plus Jakarta Sans', system-ui, sans-serif";
const BODY_FONT = "system-ui, sans-serif";
const SERIF_FONT = "Georgia, 'Times New Roman', serif";

const GOLD = "#E5A93B";
const BRASS = "#D4A34A";
const CRIMSON = "#9E2A2B";
const LAPIS_1 = "#163E63";
const LAPIS_2 = "#0F2B47";
const LAPIS_3 = "#0A1D33";
const LAPIS_CORE = "#0E2238";
const LAPIS_MUTED = "#1E3A5F";
const TEXT_SUBTLE = "#CBD5E1";
const TEXT_META = "#E2E8F0";
const NAME_TEXT = "#FFFFFF";
const IKAT_CREAM = "#FAF6F0";
const IKAT_BLUE = "#93C5FD";

/** Stepped Abrbandi (ikat) diamond silhouette, local coords ~154x164, origin-relative. */
const IKAT_WATERMARK_PATH =
  "M70 0 V14 H84 V28 H98 V42 H112 V56 H126 V70 H140 V94 H126 V108 H112 V122 H98 V136 H84 V150 H70 V164 H56 V150 H42 V136 H28 V122 H14 V108 H0 V94 H-14 V70 H0 V56 H14 V42 H28 V28 H42 V14 H56 V0 Z";

function toSentenceCase(s: string): string {
  const lower = s.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(test).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/** Draws text with manual letter-spacing (canvas has no native letter-spacing). */
function drawTrackedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  letterSpacing: number,
  align: "left" | "center" | "right" = "center"
) {
  const chars = [...text];
  const widths = chars.map((ch) => ctx.measureText(ch).width);
  const total =
    widths.reduce((a, b) => a + b, 0) + letterSpacing * (chars.length - 1);
  let startX: number;
  if (align === "center") startX = x - total / 2;
  else if (align === "right") startX = x - total;
  else startX = x;

  const prevAlign = ctx.textAlign;
  ctx.textAlign = "left";
  let cursor = startX;
  for (let i = 0; i < chars.length; i++) {
    ctx.fillText(chars[i], cursor, y);
    cursor += widths[i] + letterSpacing;
  }
  ctx.textAlign = prevAlign;
}

/** One small stepped L-shaped bracket, drawn pointing into the card from a corner. */
function drawCornerBracket(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  dx: 1 | -1,
  dy: 1 | -1,
  size: number
) {
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + dx * size, y);
  ctx.lineTo(x + dx * size * 0.4, y);
  ctx.lineTo(x + dx * size * 0.4, y + dy * size * 0.4);
  ctx.lineTo(x, y + dy * size * 0.4);
  ctx.lineTo(x, y + dy * size);
  ctx.stroke();
}

/** Outlined name pill with small filled gold diamond end-caps. */
function drawNamePlate(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  width: number,
  y: number,
  height: number,
  font: string
) {
  ctx.save();
  ctx.font = font;
  ctx.fillStyle = "rgba(11, 30, 51, 0.8)";
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, height / 2);
  ctx.fill();
  ctx.stroke();

  [x, x + width].forEach((capX) => {
    ctx.save();
    ctx.translate(capX, y + height / 2);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = BRASS;
    ctx.fillRect(-7, -7, 14, 14);
    ctx.restore();
  });

  ctx.fillStyle = NAME_TEXT;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x + 36, y + height / 2 + 1);
  ctx.restore();
}

/** 5-segment pill progress bar: filled gold up to `active`, muted lapis after. */
function drawProgressSegments(
  ctx: CanvasRenderingContext2D,
  cx: number,
  y: number,
  active: number
) {
  const segW = 80;
  const segH = 14;
  const gap = 16;
  const totalW = segW * 5 + gap * 4;
  let x = cx - totalW / 2;
  for (let i = 1; i <= 5; i++) {
    ctx.fillStyle = i <= active ? GOLD : LAPIS_MUTED;
    ctx.beginPath();
    ctx.roundRect(x, y, segW, segH, segH / 2);
    ctx.fill();
    x += segW + gap;
  }
}

/** Thin gold hairline interrupted by three small interlocking diamonds (◇◈◇). */
function drawTripleDiamondRule(
  ctx: CanvasRenderingContext2D,
  cx: number,
  y: number,
  width: number
) {
  ctx.save();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - width / 2, y);
  ctx.lineTo(cx + width / 2, y);
  ctx.stroke();

  const offsets = [-32, 0, 32];
  offsets.forEach((dx, i) => {
    const r = i === 1 ? 16 : 13;
    ctx.save();
    ctx.translate(cx + dx, y);
    ctx.rotate(Math.PI / 4);
    if (i === 1) {
      ctx.fillStyle = GOLD;
      ctx.fillRect(-r, -r, r * 2, r * 2);
    }
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 2.8;
    ctx.strokeRect(-r, -r, r * 2, r * 2);
    ctx.restore();
  });
  ctx.restore();
}

/** Faint stepped Abrbandi (ikat) diamond watermark, drawn at low opacity for tactile depth. */
function drawIkatWatermark(
  ctx: CanvasRenderingContext2D,
  tx: number,
  ty: number,
  s: number,
  color: string
) {
  const path = new Path2D(IKAT_WATERMARK_PATH);
  ctx.save();
  ctx.translate(tx, ty);
  ctx.scale(s, s);
  ctx.fillStyle = color;
  ctx.globalAlpha = 0.14;
  ctx.fill(path);
  ctx.restore();
}

/** Interlocking crimson-and-gold Samarkand girih medallion, string form for canvas export. */
function girihMedallionSvgMarkup(num: string): string {
  const kite = (deg: number) => `<g transform="rotate(${deg} 120 120)">
<polygon points="120,20 136,44 120,62 104,44" fill="${CRIMSON}" stroke="${BRASS}" stroke-width="2.2"/>
<polygon points="158,48 182,58 172,82 148,72" fill="${CRIMSON}" stroke="${BRASS}" stroke-width="2"/>
</g>`;
  const kites = [0, 45, 90, 135, 180, 225, 270, 315].map(kite).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
<polygon points="120,8 148,46 196,44 194,92 232,120 194,148 196,196 148,194 120,232 92,194 44,196 46,148 8,120 46,92 44,44 92,46" fill="${LAPIS_2}" stroke="${BRASS}" stroke-width="3.5"/>
${kites}
<rect x="64" y="64" width="112" height="112" stroke="${BRASS}" stroke-width="3.5" fill="none"/>
<rect x="64" y="64" width="112" height="112" transform="rotate(45 120 120)" stroke="${BRASS}" stroke-width="3.5" fill="none"/>
<polygon points="120,66 158,82 174,120 158,158 120,174 82,158 66,120 82,82" fill="${LAPIS_CORE}" stroke="${BRASS}" stroke-width="2.8"/>
<text x="120" y="138" text-anchor="middle" fill="${BRASS}" font-family="${SERIF_FONT}" font-weight="700" font-size="56" letter-spacing="2">${num}</text>
</svg>`;
}

/** Karvon's Do‘ppi-K mark, recolored to the `light` (white-on-dark) variant. */
function logoSvgMarkup(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
<path d="M8 12L17 5L26 12V58H8V12Z" fill="#FFFFFF"/>
<path d="M10.5 13.2L17 8L23.5 13.2V55.5H10.5V13.2Z" stroke="#133B5C" stroke-width="1.2" fill="none"/>
<rect x="12" y="14.5" width="10" height="39.5" stroke="#D97706" stroke-width="0.9" fill="none"/>
<path d="M12.5 18H15.5V15.5M21.5 18H18.5V15.5" stroke="#133B5C" stroke-width="1.1" fill="none"/>
<path d="M12.5 50.5H15.5V53M21.5 50.5H18.5V53" stroke="#133B5C" stroke-width="1.1" fill="none"/>
<path d="M17 22.5C20.5 26 21.5 31.5 20.5 36.5C19.6 40.5 17.5 43.5 15.2 44.5C13.5 43 13 39.5 14 35.5C15 31.5 13.8 27 17 22.5Z" fill="#9E2A2B" stroke="#133B5C" stroke-width="1.3"/>
<path d="M17 27.5C18.7 29.8 19.2 33.2 18.4 36.2C17.8 38.4 16.6 40 15.6 40.5C15 39.4 15 37.3 15.6 34.8C16.2 32.3 15.6 29.8 17 27.5Z" fill="#D97706"/>
<path d="M26 31.5C32.5 24 41.5 14.5 55 11.5C50 20.5 42.5 28.5 31.5 33.5L26 31.5Z" fill="#9E2A2B" stroke="#FFFFFF" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M28.5 31.2C34.5 24.5 42 17.2 51.2 14.2" stroke="#133B5C" stroke-width="1.1" stroke-dasharray="2 1.8" stroke-linecap="round" fill="none"/>
<path d="M26 34.5L31.5 32.5C42.5 37.5 50 45.5 55 54.5C41.5 51.5 32.5 42 26 34.5Z" fill="#9E2A2B" stroke="#FFFFFF" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M28.5 34.8C34.5 41.5 42 48.8 51.2 51.8" stroke="#133B5C" stroke-width="1.1" stroke-dasharray="2 1.8" stroke-linecap="round" fill="none"/>
</svg>`;
}

const imageCache = new Map<string, Promise<HTMLImageElement>>();
async function loadSvgImage(markup: string, key: string): Promise<HTMLImageElement> {
  let promise = imageCache.get(key);
  if (!promise) {
    const url = `data:image/svg+xml,${encodeURIComponent(markup)}`;
    promise = new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = async () => {
        if ("decode" in img) {
          try {
            await img.decode();
          } catch {
            /* ignore decode errors, image still usable */
          }
        }
        resolve(img);
      };
      img.onerror = () => reject(new Error(`image failed to load: ${key}`));
      img.src = url;
    });
    imageCache.set(key, promise);
  }
  return promise;
}

async function drawProofCard(
  ctx: CanvasRenderingContext2D,
  opts: { trackId: number; title: string; score: number; name: string }
) {
  await document.fonts.ready;
  const { trackId, title, score, name } = opts;
  const bekatLabel = String(trackId).padStart(2, "0");
  const [logoImg, girihImg] = await Promise.all([
    loadSvgImage(logoSvgMarkup(), "logo-light"),
    loadSvgImage(girihMedallionSvgMarkup(bekatLabel), `girih-${bekatLabel}`),
  ]);

  ctx.save();
  ctx.clearRect(0, 0, CARD_W, CARD_H);
  ctx.textBaseline = "alphabetic";

  // Samarkand Lapis Blue → Deep Midnight diagonal gradient (135deg)
  const gradient = ctx.createLinearGradient(0, 0, CARD_W, CARD_H);
  gradient.addColorStop(0, LAPIS_1);
  gradient.addColorStop(0.5, LAPIS_2);
  gradient.addColorStop(1, LAPIS_3);
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.roundRect(0, 0, CARD_W, CARD_H, 44);
  ctx.fill();

  const rightColCx = 1230;

  ctx.save();
  ctx.clip();
  // Visible stepped ikat watermarks: top-right (behind metadata/medallion), bottom-left (behind name pill)
  drawIkatWatermark(ctx, 1600 - 60, -140, 2.56, IKAT_CREAM);
  drawIkatWatermark(ctx, 1600 - 20, -110, 1.9, IKAT_BLUE);
  drawIkatWatermark(ctx, -140, CARD_H - 330, 2.56, IKAT_CREAM);
  drawIkatWatermark(ctx, -100, CARD_H - 290, 1.9, IKAT_BLUE);
  ctx.restore();

  // Subtle warm radial glow behind the right-column medallion
  const glow = ctx.createRadialGradient(
    rightColCx, 445, 20,
    rightColCx, 445, 240
  );
  glow.addColorStop(0, "rgba(217, 119, 6, 0.14)");
  glow.addColorStop(1, "rgba(217, 119, 6, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  // Outer double hairline brass-gold frame, inset 36px
  const inset = 36;
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(inset, inset, CARD_W - inset * 2, CARD_H - inset * 2, 20);
  ctx.stroke();
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(inset + 10, inset + 10, CARD_W - (inset + 10) * 2, CARD_H - (inset + 10) * 2, 14);
  ctx.stroke();

  // Stepped architectural corner brackets at all four corners
  const bSize = 56;
  drawCornerBracket(ctx, inset, inset, 1, 1, bSize);
  drawCornerBracket(ctx, CARD_W - inset, inset, -1, 1, bSize);
  drawCornerBracket(ctx, inset, CARD_H - inset, 1, -1, bSize);
  drawCornerBracket(ctx, CARD_W - inset, CARD_H - inset, -1, -1, bSize);

  // --- Left column (x: 96 → 860) ---
  const contentLeft = 96;
  const iconW = 124;
  const iconH = 135;
  const iconX = contentLeft;
  const iconY = 110;
  ctx.drawImage(logoImg, iconX, iconY, iconW, iconH);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = `800 84px ${HEADING_FONT}`;
  ctx.textAlign = "left";
  ctx.fillText("karvon", iconX + iconW + 28, iconY + 92);

  ctx.fillStyle = TEXT_SUBTLE;
  ctx.font = `600 24px ${BODY_FONT}`;
  drawTrackedText(ctx, "XALQARO BIZNES TA’LIMI", iconX + iconW + 28, iconY + 128, 3, "left");

  ctx.fillStyle = GOLD;
  ctx.font = `700 24px ${BODY_FONT}`;
  drawTrackedText(ctx, "MUVAFFAQIYATLI YAKUNLANDI", contentLeft, 480, 4, "left");

  ctx.fillStyle = "#FFFFFF";
  ctx.font = `800 68px ${HEADING_FONT}`;
  ctx.textAlign = "left";
  const titleLines = wrapText(ctx, `${trackId}-Bekat: ${toSentenceCase(title)}`, 740);
  const lineHeight = 68 * 1.15;
  titleLines.slice(0, 3).forEach((line, i) => {
    ctx.fillText(line, contentLeft, 540 + i * lineHeight + 60);
  });

  drawNamePlate(
    ctx,
    `TALABA: ${(name.trim() || "Karvon o‘quvchisi").toUpperCase()}`,
    contentLeft,
    740,
    780,
    76,
    `700 25px ${BODY_FONT}`
  );

  // --- Right column (centered at x = 1230) ---
  ctx.fillStyle = TEXT_META;
  ctx.font = `600 24px ${BODY_FONT}`;
  drawTrackedText(ctx, `BEKAT SINOVI  •  ${bekatLabel} / 05`, rightColCx, 135, 4, "center");

  const medallionSize = 440;
  ctx.drawImage(
    girihImg,
    rightColCx - medallionSize / 2,
    445 - medallionSize / 2,
    medallionSize,
    medallionSize
  );

  const medallionBottom = 445 + medallionSize / 2;
  drawProgressSegments(ctx, rightColCx, medallionBottom + 40, trackId);

  ctx.fillStyle = TEXT_META;
  ctx.font = `600 24px ${BODY_FONT}`;
  drawTrackedText(
    ctx,
    `${trackId} / 5 BEKAT  •  ${score}/5 NATIJA`,
    rightColCx,
    medallionBottom + 40 + 14 + 32,
    1.5,
    "center"
  );

  drawTripleDiamondRule(ctx, rightColCx, medallionBottom + 40 + 14 + 68, 160);

  ctx.fillStyle = GOLD;
  ctx.font = `700 28px ${BODY_FONT}`;
  drawTrackedText(ctx, "KARVON-BIZ.UZ", rightColCx, medallionBottom + 40 + 14 + 108, 6, "center");

  ctx.restore();
}

function GirihMedallion({ num }: { num: string }) {
  return (
    <svg viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">
      <polygon
        points="120,8 148,46 196,44 194,92 232,120 194,148 196,196 148,194 120,232 92,194 44,196 46,148 8,120 46,92 44,44 92,46"
        fill={LAPIS_2}
        stroke={BRASS}
        strokeWidth="3.5"
      />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 120 120)`}>
          <polygon points="120,20 136,44 120,62 104,44" fill={CRIMSON} stroke={BRASS} strokeWidth="2.2" />
          <polygon points="158,48 182,58 172,82 148,72" fill={CRIMSON} stroke={BRASS} strokeWidth="2" />
        </g>
      ))}
      <rect x="64" y="64" width="112" height="112" stroke={BRASS} strokeWidth="3.5" />
      <rect x="64" y="64" width="112" height="112" transform="rotate(45 120 120)" stroke={BRASS} strokeWidth="3.5" />
      <polygon
        points="120,66 158,82 174,120 158,158 120,174 82,158 66,120 82,82"
        fill={LAPIS_CORE}
        stroke={BRASS}
        strokeWidth="2.8"
      />
      <text
        x="120"
        y="138"
        textAnchor="middle"
        fill={BRASS}
        fontFamily={SERIF_FONT}
        fontWeight="700"
        fontSize="56"
        letterSpacing="2"
      >
        {num}
      </text>
    </svg>
  );
}

function IkatWatermark({ style }: { style?: React.CSSProperties }) {
  return (
    <svg
      viewBox="-14 0 154 164"
      className="absolute"
      style={style}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d={IKAT_WATERMARK_PATH} fill={IKAT_CREAM} opacity="0.14" />
      <path d={IKAT_WATERMARK_PATH} fill={IKAT_BLUE} opacity="0.14" transform="translate(10,8) scale(0.85)" />
    </svg>
  );
}

function TripleDiamondRule() {
  return (
    <svg viewBox="0 0 120 14" className="h-3.5 w-28" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="0" y1="7" x2="120" y2="7" stroke={GOLD} strokeWidth="0.6" />
      <g stroke={GOLD} strokeWidth="0.9" fill="none">
        <rect x="46" y="2.5" width="9" height="9" transform="rotate(45 50.5 7)" />
        <rect x="55.5" y="1.5" width="11" height="11" transform="rotate(45 61 7)" fill={GOLD} />
        <rect x="65" y="2.5" width="9" height="9" transform="rotate(45 69.5 7)" />
      </g>
    </svg>
  );
}

export function ProofCardModal({
  trackId,
  trackTitle,
  score,
  onClose,
  onRetake,
  nextTrackHref,
}: {
  trackId: number;
  trackTitle: string;
  score: number;
  onClose: () => void;
  onRetake?: () => void;
  nextTrackHref?: string;
}) {
  const [name, setName] = useState("");
  const [sharing, setSharing] = useState(false);
  const [previewScale, setPreviewScale] = useState(1);
  const previewContainerRef = useRef<HTMLDivElement | null>(null);
  const exportCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const title = getTrack(trackId)?.titleUz ?? trackTitle;
  const bekatLabel = String(trackId).padStart(2, "0");

  // Scale the fixed 1600x1008 design canvas to fit the container width via a
  // plain CSS transform (rather than an <svg>+<foreignObject> viewBox scale,
  // which several WebKit/Safari versions fail to apply to embedded HTML,
  // clipping the right/bottom of the card) so every element scales
  // identically regardless of modal width or browser.
  useEffect(() => {
    const container = previewContainerRef.current;
    if (!container) return;
    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width;
      if (width) setPreviewScale(width / CARD_W);
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  // Strictly locked until the student has actually passed (score >= 4/5).
  if (score < 4) return null;

  async function renderExportPng(): Promise<Blob | null> {
    if (!exportCanvasRef.current) {
      exportCanvasRef.current = document.createElement("canvas");
      exportCanvasRef.current.width = CARD_W;
      exportCanvasRef.current.height = CARD_H;
    }
    const canvas = exportCanvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    await drawProofCard(ctx, { trackId, title, score, name });
    return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob), "image/png"));
  }

  async function handleDownload() {
    const blob = await renderExportPng();
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.download = "karvon-bekat-kartasi.png";
    link.href = url;
    link.click();
    URL.revokeObjectURL(url);
  }

  async function handleShare() {
    setSharing(true);
    try {
      const blob = await renderExportPng();
      if (!blob) return;
      const file = new File([blob], "karvon-bekat-kartasi.png", { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: "Karvon Bekat Kartasi",
        });
      } else {
        await handleDownload();
      }
    } catch {
      /* user cancelled share sheet or it is unsupported — no-op */
    } finally {
      setSharing(false);
    }
  }

  const canShareFiles =
    typeof navigator !== "undefined" && typeof navigator.share === "function";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-5">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-heading font-bold text-(--color-slate)">
            Tabriklaymiz! {trackId}-Bekat yakunlandi 🎉
          </h3>
          <button onClick={onClose} aria-label="Yopish">
            <X size={20} className="text-(--color-slate)/50" />
          </button>
        </div>

        {/*
          Fixed 1600x1008 design canvas, scaled to fit the container width via
          a ResizeObserver-driven CSS transform, so every element (logo, type,
          medallion) scales identically regardless of modal width or browser —
          the exact same numbers the 1600x1008 PNG exporter below uses.
        */}
        <div
          ref={previewContainerRef}
          className="relative mx-auto mb-4 w-full max-w-[560px] overflow-hidden rounded-[28px]"
          style={{ aspectRatio: `${CARD_W} / ${CARD_H}` }}
        >
          <div
            className="absolute left-0 top-0 overflow-hidden rounded-[28px]"
            style={{
              width: CARD_W,
              height: CARD_H,
              transform: `scale(${previewScale})`,
              transformOrigin: "top left",
            }}
          >
              <div
                className="relative h-full w-full overflow-hidden rounded-[28px]"
                style={{
                  background: `linear-gradient(135deg, ${LAPIS_1} 0%, ${LAPIS_2} 50%, ${LAPIS_3} 100%)`,
                }}
              >
                {/* Warm radial glow behind the medallion */}
                <div
                  className="pointer-events-none absolute"
                  style={{
                    left: 1230 - 240,
                    top: 445 - 240,
                    width: 480,
                    height: 480,
                    borderRadius: "9999px",
                    background: "radial-gradient(circle, rgba(217,119,6,0.16) 0%, rgba(217,119,6,0) 70%)",
                  }}
                />

                {/* Visible stepped ikat corner watermarks */}
                <IkatWatermark style={{ right: -60, top: -140, width: 420, height: 446 }} />
                <IkatWatermark
                  style={{ left: -140, bottom: -330, width: 420, height: 446, transform: "scaleX(-1)" }}
                />

                {/* Outer double hairline brass-gold frame + stepped corner brackets */}
                <svg
                  viewBox={`0 0 ${CARD_W} ${CARD_H}`}
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <rect x="36" y="36" width={CARD_W - 72} height={CARD_H - 72} rx="20" fill="none" stroke={BRASS} strokeWidth="2" />
                  <rect x="46" y="46" width={CARD_W - 92} height={CARD_H - 92} rx="14" fill="none" stroke={BRASS} strokeWidth="1" />
                  {[
                    [36, 36, 1, 1],
                    [CARD_W - 36, 36, -1, 1],
                    [36, CARD_H - 36, 1, -1],
                    [CARD_W - 36, CARD_H - 36, -1, -1],
                  ].map(([x, y, dx, dy], i) => (
                    <path
                      key={i}
                      d={`M${x + dx * 56} ${y} L${x + dx * 22} ${y} L${x + dx * 22} ${y + dy * 22} L${x} ${y + dy * 22} L${x} ${y + dy * 56}`}
                      fill="none"
                      stroke={BRASS}
                      strokeWidth="3"
                    />
                  ))}
                </svg>

                {/* Left column */}
                <div className="absolute flex items-center gap-7" style={{ left: 96, top: 110 }}>
                  <KarvonLogo light iconOnly className="shrink-0 [&_svg]:h-[135px] [&_svg]:w-[124px]" />
                  <div className="flex flex-col leading-none">
                    <span className="font-heading font-extrabold text-white" style={{ fontSize: 84, letterSpacing: "-0.01em" }}>
                      karvon
                    </span>
                    <span
                      className="mt-3 font-semibold"
                      style={{ fontSize: 24, letterSpacing: "0.16em", color: TEXT_SUBTLE }}
                    >
                      XALQARO BIZNES TA’LIMI
                    </span>
                  </div>
                </div>

                <div
                  className="absolute font-bold"
                  style={{ left: 96, top: 480, fontSize: 24, letterSpacing: "0.16em", color: GOLD }}
                >
                  MUVAFFAQIYATLI YAKUNLANDI
                </div>

                <h4
                  className="font-heading absolute font-extrabold text-white"
                  style={{ left: 96, top: 540, maxWidth: 740, fontSize: 68, lineHeight: 1.15 }}
                >
                  {trackId}-Bekat: {toSentenceCase(title)}
                </h4>

                <div
                  className="absolute flex items-center justify-start rounded-full border-2"
                  style={{
                    left: 96,
                    top: 780,
                    width: 740,
                    height: 76,
                    padding: "0 36px",
                    borderColor: BRASS,
                    background: "rgba(11, 30, 51, 0.8)",
                  }}
                >
                  <span className="absolute -left-[7px] top-1/2 h-3.5 w-3.5 -translate-y-1/2 rotate-45" style={{ backgroundColor: BRASS }} />
                  <span className="font-bold text-white" style={{ fontSize: 25, letterSpacing: "0.08em" }}>
                    TALABA: {(name.trim() || "Karvon o‘quvchisi").toUpperCase()}
                  </span>
                  <span className="absolute -right-[7px] top-1/2 h-3.5 w-3.5 -translate-y-1/2 rotate-45" style={{ backgroundColor: BRASS }} />
                </div>

                {/* Right column, centered at x = 1230 */}
                <div
                  className="absolute flex flex-col items-center font-semibold"
                  style={{ left: 1230 - 400, top: 135 - 14, width: 800, fontSize: 24, letterSpacing: "0.16em", color: TEXT_META }}
                >
                  BEKAT SINOVI&nbsp;&nbsp;•&nbsp;&nbsp;{bekatLabel} / 05
                </div>

                <div
                  className="absolute"
                  style={{ left: 1230 - 220, top: 445 - 220, width: 440, height: 440 }}
                >
                  <GirihMedallion num={bekatLabel} />
                </div>

                <div className="absolute flex items-center gap-4" style={{ left: 1230 - 232, top: 445 + 220 + 40 }}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span
                      key={n}
                      className="rounded-full"
                      style={{ width: 80, height: 14, backgroundColor: n <= trackId ? GOLD : LAPIS_MUTED }}
                    />
                  ))}
                </div>

                <div
                  className="absolute font-semibold"
                  style={{
                    left: 1230 - 400,
                    top: 445 + 220 + 40 + 14 + 14,
                    width: 800,
                    textAlign: "center",
                    fontSize: 24,
                    color: TEXT_META,
                  }}
                >
                  {trackId} / 5 BEKAT&nbsp;&nbsp;•&nbsp;&nbsp;{score}/5 NATIJA
                </div>

                <div
                  className="absolute"
                  style={{ left: 1230 - 56, top: 445 + 220 + 40 + 14 + 14 + 40 }}
                >
                  <TripleDiamondRule />
                </div>

                <div
                  className="absolute font-bold"
                  style={{
                    left: 1230 - 400,
                    top: 445 + 220 + 40 + 14 + 14 + 40 + 36,
                    width: 800,
                    textAlign: "center",
                    fontSize: 28,
                    letterSpacing: "0.25em",
                    color: GOLD,
                  }}
                >
                  KARVON-BIZ.UZ
                </div>
              </div>
          </div>
        </div>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ismingizni kiriting"
          className="mb-3 w-full rounded-full border border-(--color-hairline) px-4 py-2 text-sm outline-none focus:border-(--color-teal)"
        />

        <div className="flex flex-col gap-2 sm:flex-row">
          <button
            onClick={handleDownload}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-(--color-teal) px-4 py-2.5 text-sm font-semibold text-white"
          >
            <Download size={16} /> Kartani yuklab olish (PNG)
          </button>
          {canShareFiles && (
            <button
              onClick={handleShare}
              disabled={sharing}
              className="flex flex-1 items-center justify-center gap-2 rounded-full border border-(--color-hairline) px-4 py-2.5 text-sm font-semibold text-(--color-slate) hover:border-(--color-teal)/40 disabled:opacity-60"
            >
              <Share2 size={15} /> Ulashish
            </button>
          )}
        </div>

        {onRetake && (
          <button
            onClick={onRetake}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-full border border-(--color-hairline) px-4 py-2.5 text-sm font-semibold text-(--color-slate) hover:border-(--color-teal)/40"
          >
            <RotateCcw size={15} /> Sinovni qayta topshirish
          </button>
        )}

        {nextTrackHref && (
          <Link
            href={nextTrackHref}
            onClick={onClose}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-full border border-(--color-hairline) px-4 py-2.5 text-sm font-semibold text-(--color-slate) hover:border-(--color-teal)/40"
          >
            Keyingi Bekatga O‘tish <ArrowRight size={15} />
          </Link>
        )}
      </div>
    </div>
  );
}
