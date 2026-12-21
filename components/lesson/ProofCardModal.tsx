"use client";

import { useEffect, useRef, useState } from "react";
import { X, Download, ArrowRight, RotateCcw, Share2 } from "lucide-react";
import Link from "next/link";
import { getTrack, getTrackTitle } from "@/data/curriculum";
import { useLanguage, type Language } from "@/lib/i18n";

const CARD_TEXT: Record<
  Language,
  {
    tagline: string;
    completed: string;
    studentPrefix: string;
    defaultStudent: string;
    quizLabel: string;
    resultLabel: (trackId: number, score: number) => string;
  }
> = {
  uz: {
    tagline: "XALQARO BIZNES TA’LIMI",
    completed: "MUVAFFAQIYATLI YAKUNLANDI",
    studentPrefix: "TALABA",
    defaultStudent: "Karvon o‘quvchisi",
    quizLabel: "BEKAT SINOVI",
    resultLabel: (trackId, score) => `${trackId} / 5 BEKAT  •  ${score}/5 NATIJA`,
  },
  ru: {
    tagline: "МЕЖДУНАРОДНОЕ БИЗНЕС-ОБРАЗОВАНИЕ",
    completed: "УСПЕШНО ЗАВЕРШЕНО",
    studentPrefix: "УЧЕНИК",
    defaultStudent: "Ученик Karvon",
    quizLabel: "ТЕСТ ПО БЕКАТУ",
    resultLabel: (trackId, score) => `${trackId} / 5 БЕКАТ  •  ${score}/5 РЕЗУЛЬТАТ`,
  },
  en: {
    tagline: "INTERNATIONAL BUSINESS EDUCATION",
    completed: "SUCCESSFULLY COMPLETED",
    studentPrefix: "STUDENT",
    defaultStudent: "Karvon student",
    quizLabel: "BEKAT QUIZ",
    resultLabel: (trackId, score) => `${trackId} / 5 BEKAT  •  ${score}/5 SCORE`,
  },
};

const MODAL_TEXT = {
  uz: {
    heading: (trackId: number) => `Tabriklaymiz! ${trackId}-Bekat yakunlandi 🎉`,
    close: "Yopish",
    namePlaceholder: "Ismingizni kiriting",
    download: "Kartani yuklab olish (PNG)",
    share: "Ulashish",
    shareFileTitle: "Karvon Bekat Kartasi",
    retake: "Sinovni qayta topshirish",
    nextBekat: "Keyingi Bekatga O‘tish",
  },
  ru: {
    heading: (trackId: number) => `Поздравляем! Бекат ${trackId} завершён 🎉`,
    close: "Закрыть",
    namePlaceholder: "Введите ваше имя",
    download: "Скачать карточку (PNG)",
    share: "Поделиться",
    shareFileTitle: "Карточка Беката Karvon",
    retake: "Пройти тест заново",
    nextBekat: "Перейти к следующему Бекату",
  },
  en: {
    heading: (trackId: number) => `Congratulations! Bekat ${trackId} is complete 🎉`,
    close: "Close",
    namePlaceholder: "Enter your name",
    download: "Download card (PNG)",
    share: "Share",
    shareFileTitle: "Karvon Bekat Card",
    retake: "Retake the quiz",
    nextBekat: "Go to the next Bekat",
  },
};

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
  opts: { trackId: number; title: string; score: number; name: string; language: Language }
) {
  await document.fonts.ready;
  const { trackId, title, score, name, language } = opts;
  const t = CARD_TEXT[language];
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
  drawTrackedText(ctx, t.tagline, iconX + iconW + 28, iconY + 128, 3, "left");

  ctx.fillStyle = GOLD;
  ctx.font = `700 24px ${BODY_FONT}`;
  drawTrackedText(ctx, t.completed, contentLeft, 480, 4, "left");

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
    `${t.studentPrefix}: ${(name.trim() || t.defaultStudent).toUpperCase()}`,
    contentLeft,
    740,
    780,
    76,
    `700 25px ${BODY_FONT}`
  );

  // --- Right column (centered at x = 1230) ---
  ctx.fillStyle = TEXT_META;
  ctx.font = `600 24px ${BODY_FONT}`;
  drawTrackedText(ctx, `${t.quizLabel}  •  ${bekatLabel} / 05`, rightColCx, 135, 4, "center");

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
    t.resultLabel(trackId, score),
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

/** Girih medallion graphic only (no enclosing <svg>), for embedding at any size via a parent nested <svg>. */
function GirihMedallionContent({ num }: { num: string }) {
  return (
    <>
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
      <rect x="64" y="64" width="112" height="112" stroke={BRASS} strokeWidth="3.5" fill="none" />
      <rect x="64" y="64" width="112" height="112" transform="rotate(45 120 120)" stroke={BRASS} strokeWidth="3.5" fill="none" />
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
    </>
  );
}

/** Karvon's Do‘ppi-K mark, light (white-on-dark) variant, path data only for embedding in a parent nested <svg>. */
function KarvonMarkLight() {
  return (
    <>
      <path d="M8 12L17 5L26 12V58H8V12Z" fill="#FFFFFF" />
      <path d="M10.5 13.2L17 8L23.5 13.2V55.5H10.5V13.2Z" stroke="#133B5C" strokeWidth="1.2" fill="none" />
      <rect x="12" y="14.5" width="10" height="39.5" stroke="#D97706" strokeWidth="0.9" fill="none" />
      <path d="M12.5 18H15.5V15.5M21.5 18H18.5V15.5" stroke="#133B5C" strokeWidth="1.1" fill="none" />
      <path d="M12.5 50.5H15.5V53M21.5 50.5H18.5V53" stroke="#133B5C" strokeWidth="1.1" fill="none" />
      <path
        d="M17 22.5C20.5 26 21.5 31.5 20.5 36.5C19.6 40.5 17.5 43.5 15.2 44.5C13.5 43 13 39.5 14 35.5C15 31.5 13.8 27 17 22.5Z"
        fill="#9E2A2B"
        stroke="#133B5C"
        strokeWidth="1.3"
      />
      <path
        d="M17 27.5C18.7 29.8 19.2 33.2 18.4 36.2C17.8 38.4 16.6 40 15.6 40.5C15 39.4 15 37.3 15.6 34.8C16.2 32.3 15.6 29.8 17 27.5Z"
        fill="#D97706"
      />
      <path
        d="M26 31.5C32.5 24 41.5 14.5 55 11.5C50 20.5 42.5 28.5 31.5 33.5L26 31.5Z"
        fill="#9E2A2B"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M28.5 31.2C34.5 24.5 42 17.2 51.2 14.2"
        stroke="#133B5C"
        strokeWidth="1.1"
        strokeDasharray="2 1.8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M26 34.5L31.5 32.5C42.5 37.5 50 45.5 55 54.5C41.5 51.5 32.5 42 26 34.5Z"
        fill="#9E2A2B"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M28.5 34.8C34.5 41.5 42 48.8 51.2 51.8"
        stroke="#133B5C"
        strokeWidth="1.1"
        strokeDasharray="2 1.8"
        strokeLinecap="round"
        fill="none"
      />
    </>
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
  const { language } = useLanguage();
  const t = CARD_TEXT[language];
  const m = MODAL_TEXT[language];
  const [name, setName] = useState("");
  const [sharing, setSharing] = useState(false);
  const exportCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const trackObj = getTrack(trackId);
  const title = trackObj ? getTrackTitle(trackObj, language) : trackTitle;
  const bekatLabel = String(trackId).padStart(2, "0");
  const fullTitle = `${trackId}-Bekat: ${toSentenceCase(title)}`;

  // Wrapped title lines for the native-SVG preview below, measured with the
  // exact font/width the 1600x1008 PNG exporter uses, so both wrap identically.
  const [titleLines, setTitleLines] = useState<string[]>(() => {
    if (typeof document === "undefined") return [fullTitle];
    const ctx = document.createElement("canvas").getContext("2d");
    if (!ctx) return [fullTitle];
    ctx.font = `800 68px ${HEADING_FONT}`;
    return wrapText(ctx, fullTitle, 740).slice(0, 3);
  });

  useEffect(() => {
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (cancelled) return;
      const ctx = document.createElement("canvas").getContext("2d");
      if (!ctx) return;
      ctx.font = `800 68px ${HEADING_FONT}`;
      setTitleLines(wrapText(ctx, fullTitle, 740).slice(0, 3));
    });
    return () => {
      cancelled = true;
    };
  }, [fullTitle]);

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
    await drawProofCard(ctx, { trackId, title, score, name, language });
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
          title: m.shareFileTitle,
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
            {m.heading(trackId)}
          </h3>
          <button onClick={onClose} aria-label={m.close}>
            <X size={20} className="text-(--color-slate)/50" />
          </button>
        </div>

        {/*
          Single self-contained responsive <svg viewBox="0 0 1600 1008">: the
          entire card is drawn with native SVG primitives only (no
          <foreignObject>), so the viewBox scales every element identically at
          any modal width in every browser — including WebKit/Safari, where
          foreignObject-embedded HTML can fail to follow the ancestor SVG's
          viewBox scale and clip the right/bottom of the card. Same geometry
          (coordinates, fonts, colors) as the 1600x1008 PNG exporter above, so
          "Kartani yuklab olish (PNG)" and "Ulashish" stay pixel-identical.
        */}
        <svg
          viewBox={`0 0 ${CARD_W} ${CARD_H}`}
          className="mx-auto mb-4 block h-auto w-full max-w-[560px] rounded-xl shadow-lg"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="proofCardBg" x1="0" y1="0" x2={CARD_W} y2={CARD_H} gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={LAPIS_1} />
              <stop offset="50%" stopColor={LAPIS_2} />
              <stop offset="100%" stopColor={LAPIS_3} />
            </linearGradient>
            <radialGradient id="proofCardGlow" cx={1230} cy={445} r={240} fx={1230} fy={445} gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(217,119,6,0.14)" />
              <stop offset="100%" stopColor="rgba(217,119,6,0)" />
            </radialGradient>
            <clipPath id="proofCardClip">
              <rect x="0" y="0" width={CARD_W} height={CARD_H} rx="44" />
            </clipPath>
          </defs>

          <rect x="0" y="0" width={CARD_W} height={CARD_H} rx="44" fill="url(#proofCardBg)" />

          <g clipPath="url(#proofCardClip)">
            {/* Visible stepped ikat corner watermarks */}
            <g transform="translate(1540 -140) scale(2.56)" opacity={0.14} fill={IKAT_CREAM}>
              <path d={IKAT_WATERMARK_PATH} />
            </g>
            <g transform="translate(1580 -110) scale(1.9)" opacity={0.14} fill={IKAT_BLUE}>
              <path d={IKAT_WATERMARK_PATH} />
            </g>
            <g transform={`translate(-140 ${CARD_H - 330}) scale(2.56)`} opacity={0.14} fill={IKAT_CREAM}>
              <path d={IKAT_WATERMARK_PATH} />
            </g>
            <g transform={`translate(-100 ${CARD_H - 290}) scale(1.9)`} opacity={0.14} fill={IKAT_BLUE}>
              <path d={IKAT_WATERMARK_PATH} />
            </g>

            {/* Warm radial glow behind the medallion */}
            <rect x="0" y="0" width={CARD_W} height={CARD_H} fill="url(#proofCardGlow)" />
          </g>

          {/* Outer double hairline brass-gold frame + stepped corner brackets */}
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

          {/* Left column */}
          <svg x={96} y={110} width={124} height={135} viewBox="0 0 64 64">
            <KarvonMarkLight />
          </svg>
          <text x={248} y={202} fontFamily={HEADING_FONT} fontWeight={800} fontSize={84} fill="#FFFFFF">
            karvon
          </text>
          <text x={248} y={238} fontFamily={BODY_FONT} fontWeight={600} fontSize={24} fill={TEXT_SUBTLE} style={{ letterSpacing: "3px" }}>
            {t.tagline}
          </text>
          <text x={96} y={480} fontFamily={BODY_FONT} fontWeight={700} fontSize={24} fill={GOLD} style={{ letterSpacing: "4px" }}>
            {t.completed}
          </text>
          {titleLines.map((line, i) => (
            <text key={i} x={96} y={600 + i * 78.2} fontFamily={HEADING_FONT} fontWeight={800} fontSize={68} fill="#FFFFFF">
              {line}
            </text>
          ))}

          {/* Name plate */}
          <rect x={96} y={780} width={740} height={76} rx={38} fill="rgba(11, 30, 51, 0.8)" stroke={BRASS} strokeWidth={2} />
          <rect x={-7} y={-7} width={14} height={14} transform="translate(96 818) rotate(45)" fill={BRASS} />
          <rect x={-7} y={-7} width={14} height={14} transform="translate(836 818) rotate(45)" fill={BRASS} />
          <text x={132} y={819} dominantBaseline="middle" fontFamily={BODY_FONT} fontWeight={700} fontSize={25} fill="#FFFFFF">
            {t.studentPrefix}: {(name.trim() || t.defaultStudent).toUpperCase()}
          </text>

          {/* Right column, centered at x = 1230 */}
          <text
            x={1230}
            y={135}
            textAnchor="middle"
            fontFamily={BODY_FONT}
            fontWeight={600}
            fontSize={24}
            fill={TEXT_META}
            style={{ letterSpacing: "4px" }}
          >
            {t.quizLabel} &#8226; {bekatLabel} / 05
          </text>

          <svg x={1010} y={225} width={440} height={440} viewBox="0 0 240 240" fill="none">
            <GirihMedallionContent num={bekatLabel} />
          </svg>

          {[1, 2, 3, 4, 5].map((n) => (
            <rect
              key={n}
              x={998 + (n - 1) * 96}
              y={705}
              width={80}
              height={14}
              rx={7}
              fill={n <= trackId ? GOLD : LAPIS_MUTED}
            />
          ))}

          <text
            x={1230}
            y={751}
            textAnchor="middle"
            fontFamily={BODY_FONT}
            fontWeight={600}
            fontSize={24}
            fill={TEXT_META}
            style={{ letterSpacing: "1.5px" }}
          >
            {t.resultLabel(trackId, score)}
          </text>

          <g>
            <line x1={1150} y1={787} x2={1310} y2={787} stroke={GOLD} strokeWidth={2} />
            {[-32, 0, 32].map((dx, i) => {
              const r = i === 1 ? 16 : 13;
              return (
                <rect
                  key={dx}
                  x={-r}
                  y={-r}
                  width={r * 2}
                  height={r * 2}
                  transform={`translate(${1230 + dx} 787) rotate(45)`}
                  fill={i === 1 ? GOLD : "none"}
                  stroke={GOLD}
                  strokeWidth={2.8}
                />
              );
            })}
          </g>

          <text
            x={1230}
            y={827}
            textAnchor="middle"
            fontFamily={BODY_FONT}
            fontWeight={700}
            fontSize={28}
            fill={GOLD}
            style={{ letterSpacing: "6px" }}
          >
            KARVON-BIZ.UZ
          </text>
        </svg>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={m.namePlaceholder}
          className="mb-3 w-full rounded-full border border-(--color-hairline) px-4 py-2 text-sm outline-none focus:border-(--color-teal)"
        />

        <div className="flex flex-col gap-2 sm:flex-row">
          <button
            onClick={handleDownload}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-(--color-teal) px-4 py-2.5 text-sm font-semibold text-white"
          >
            <Download size={16} /> {m.download}
          </button>
          {canShareFiles && (
            <button
              onClick={handleShare}
              disabled={sharing}
              className="flex flex-1 items-center justify-center gap-2 rounded-full border border-(--color-hairline) px-4 py-2.5 text-sm font-semibold text-(--color-slate) hover:border-(--color-teal)/40 disabled:opacity-60"
            >
              <Share2 size={15} /> {m.share}
            </button>
          )}
        </div>

        {onRetake && (
          <button
            onClick={onRetake}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-full border border-(--color-hairline) px-4 py-2.5 text-sm font-semibold text-(--color-slate) hover:border-(--color-teal)/40"
          >
            <RotateCcw size={15} /> {m.retake}
          </button>
        )}

        {nextTrackHref && (
          <Link
            href={nextTrackHref}
            onClick={onClose}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-full border border-(--color-hairline) px-4 py-2.5 text-sm font-semibold text-(--color-slate) hover:border-(--color-teal)/40"
          >
            {m.nextBekat} <ArrowRight size={15} />
          </Link>
        )}
      </div>
    </div>
  );
}
