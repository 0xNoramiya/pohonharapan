"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Daun, LEAF_ANCHOR_POINTS, SIZE_BY_EMOSI, THEMES } from "@/lib/mock";

type Props = {
  daun: Daun[];
  manifestoReady: boolean;
  hasManifesto: boolean;
  onTrunkClick: () => void;
};

const INK = "#1b1d22";
const CLAY = "#b8412c";
const CLAY_DEEP = "#7d2a1a";
const MOSS_DEEP = "#2c3720";
const OCHRE = "#c8932a";
const PAPER = "#f1e7d0";

export function Tree({ daun, manifestoReady, hasManifesto, onTrunkClick }: Props) {
  return (
    <svg
      viewBox="0 0 800 720"
      className="w-full max-w-3xl mx-auto block"
      role="img"
      aria-label="Pohon harapan kampung dengan daun-daun harapan warga"
    >
      <defs>
        <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#dccfae" />
          <stop offset="55%" stopColor="#e7dabe" />
          <stop offset="100%" stopColor="#d4c597" />
        </linearGradient>
        <radialGradient id="sunGlow" cx="50%" cy="50%">
          <stop offset="0%" stopColor={OCHRE} stopOpacity="0.5" />
          <stop offset="100%" stopColor={OCHRE} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ground" cx="50%" cy="50%">
          <stop offset="0%" stopColor={INK} stopOpacity="0.18" />
          <stop offset="100%" stopColor={INK} stopOpacity="0" />
        </radialGradient>
        <pattern id="hatch" patternUnits="userSpaceOnUse" width="5" height="5" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="5" stroke={INK} strokeWidth="1.4" />
        </pattern>
        <pattern id="kawung" patternUnits="userSpaceOnUse" width="40" height="40">
          <g fill="none" stroke={INK} strokeWidth="0.5" opacity="0.45">
            <circle cx="10" cy="10" r="6" />
            <circle cx="30" cy="10" r="6" />
            <circle cx="10" cy="30" r="6" />
            <circle cx="30" cy="30" r="6" />
            <circle cx="20" cy="20" r="1.5" />
          </g>
        </pattern>
      </defs>

      {/* Sky */}
      <rect width="800" height="720" fill="url(#sky)" />

      {/* Sun glow */}
      <circle cx="640" cy="160" r="130" fill="url(#sunGlow)" />
      <circle cx="640" cy="160" r="48" fill={OCHRE} opacity="0.32" />
      <circle cx="640" cy="160" r="34" fill={OCHRE} opacity="0.55" />
      {/* Sun rays - faint */}
      <g opacity="0.25" stroke={OCHRE} strokeWidth="1.6" strokeLinecap="round">
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i * 30 * Math.PI) / 180;
          const x1 = 640 + Math.cos(angle) * 56;
          const y1 = 160 + Math.sin(angle) * 56;
          const x2 = 640 + Math.cos(angle) * 78;
          const y2 = 160 + Math.sin(angle) * 78;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
        })}
      </g>

      {/* Distant horizon ground */}
      <path
        d="M 0 624 L 60 615 L 130 622 L 210 614 L 290 622 L 380 616 L 470 624 L 560 618 L 650 622 L 730 616 L 800 622 L 800 720 L 0 720 Z"
        fill={MOSS_DEEP}
        opacity="0.55"
      />

      {/* Distant kampung silhouette: simple house shapes */}
      <g fill={INK} opacity="0.4">
        <g transform="translate(60 590)">
          <rect x="0" y="6" width="22" height="14" />
          <polygon points="-4,6 11,-3 26,6" />
        </g>
        <g transform="translate(115 596)">
          <rect x="0" y="5" width="18" height="11" />
          <polygon points="-3,5 9,-2 21,5" />
        </g>
        <g transform="translate(160 592)">
          <rect x="0" y="6" width="20" height="13" />
          <polygon points="-3,6 10,-2 23,6" />
        </g>
        <g transform="translate(670 594)">
          <rect x="0" y="6" width="24" height="14" />
          <polygon points="-4,6 12,-3 28,6" />
        </g>
        <g transform="translate(720 600)">
          <rect x="0" y="5" width="16" height="11" />
          <polygon points="-2,5 8,-1 18,5" />
        </g>
      </g>

      {/* Foreground ground shadow */}
      <ellipse cx="400" cy="668" rx="310" ry="36" fill="url(#ground)" />

      {/* Trunk + branches */}
      <g>
        {/* Trunk main */}
        <path
          d="M 400 660 Q 376 560 396 460 Q 416 360 390 260 Q 378 200 404 150"
          stroke={CLAY_DEEP}
          strokeWidth="44"
          strokeLinecap="round"
          fill="none"
        />
        {/* Hatched grain over trunk */}
        <path
          d="M 400 660 Q 376 560 396 460 Q 416 360 390 260 Q 378 200 404 150"
          stroke="url(#hatch)"
          strokeWidth="44"
          strokeLinecap="round"
          fill="none"
          opacity="0.22"
        />
        {/* Inner highlight line */}
        <path
          d="M 400 660 Q 376 560 396 460 Q 416 360 390 260 Q 378 200 404 150"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
          opacity="0.5"
        />

        {/* Branches */}
        {[
          ["M 395 380 Q 320 340 230 318", 13],
          ["M 400 320 Q 480 290 590 278", 14],
          ["M 393 240 Q 320 200 240 218", 11],
          ["M 400 200 Q 480 170 568 188", 11],
          ["M 395 460 Q 460 470 548 460", 13],
          ["M 393 460 Q 320 470 248 470", 13],
        ].map(([d, w], i) => (
          <g key={i}>
            <path d={d as string} stroke={CLAY_DEEP} strokeWidth={w as number} strokeLinecap="round" fill="none" />
            <path d={d as string} stroke={INK} strokeWidth="1.1" strokeLinecap="round" fill="none" opacity="0.4" />
          </g>
        ))}
      </g>

      {/* Manifesto wax-seal stamp on trunk */}
      {(manifestoReady || hasManifesto) && (
        <motion.g
          initial={{ scale: 0, rotate: -25 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 180, damping: 14 }}
          onClick={onTrunkClick}
          style={{ cursor: "pointer" }}
        >
          <motion.g
            animate={hasManifesto ? {} : { scale: [1, 1.05, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "400px 540px" }}
          >
            {/* Outer glow ring when ready */}
            {!hasManifesto && (
              <motion.circle
                cx="400"
                cy="540"
                r="62"
                fill="none"
                stroke={CLAY}
                strokeWidth="1.5"
                strokeDasharray="4 6"
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: "400px 540px" }}
              />
            )}
            {/* Octagonal seal */}
            <polygon
              points="400,485 444,499 470,540 444,581 400,595 356,581 330,540 356,499"
              fill={CLAY}
              stroke={CLAY_DEEP}
              strokeWidth="3"
            />
            <polygon
              points="400,495 437,508 460,540 437,572 400,584 363,572 340,540 363,508"
              fill="none"
              stroke={PAPER}
              strokeWidth="1.2"
              opacity="0.7"
            />
            {/* Stamp text */}
            <text
              x="400"
              y="528"
              textAnchor="middle"
              fill={PAPER}
              fontSize="9"
              fontWeight="500"
              style={{ fontFamily: "var(--font-mono), monospace", letterSpacing: "2.4px" }}
            >
              {hasManifesto ? "BUKA" : "MANIFESTO"}
            </text>
            <text
              x="400"
              y="556"
              textAnchor="middle"
              fill={PAPER}
              fontSize="22"
              fontStyle="italic"
              fontWeight="500"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              ✻
            </text>
            <text
              x="400"
              y="572"
              textAnchor="middle"
              fill={PAPER}
              fontSize="7"
              opacity="0.85"
              style={{ fontFamily: "var(--font-mono), monospace", letterSpacing: "1.5px" }}
            >
              No. 01
            </text>
          </motion.g>
        </motion.g>
      )}

      {/* Leaves */}
      <AnimatePresence>
        {daun.map((d) => {
          const anchor = LEAF_ANCHOR_POINTS[d.posisi_index % LEAF_ANCHOR_POINTS.length];
          const size = SIZE_BY_EMOSI[d.kekuatan_emosi];
          const theme = THEMES[d.tema];
          const tilt = ((d.posisi_index * 17) % 30) - 15;
          const sway = 1.5 + (d.posisi_index % 3);

          return (
            <motion.g
              key={d.id}
              initial={{ scale: 0, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 180, damping: 14 }}
              style={{ transformOrigin: `${anchor.x}px ${anchor.y}px` }}
            >
              <motion.g
                animate={{ rotate: [tilt - sway, tilt + sway, tilt - sway] }}
                transition={{ duration: 4 + (d.posisi_index % 3), repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: `${anchor.x}px ${anchor.y}px` }}
              >
                {/* Hand-printed ink-blot: two offset ellipses */}
                <ellipse
                  cx={anchor.x - 2}
                  cy={anchor.y + 1.5}
                  rx={size * 0.56}
                  ry={size * 0.46}
                  fill={theme.warna}
                  opacity="0.25"
                  transform={`rotate(${tilt} ${anchor.x} ${anchor.y})`}
                />
                <ellipse
                  cx={anchor.x + 2}
                  cy={anchor.y - 1.5}
                  rx={size * 0.5}
                  ry={size * 0.42}
                  fill={theme.warna}
                  opacity="0.5"
                  transform={`rotate(${-tilt * 0.6} ${anchor.x} ${anchor.y})`}
                />
                {/* Outline */}
                <ellipse
                  cx={anchor.x}
                  cy={anchor.y}
                  rx={size * 0.5}
                  ry={size * 0.43}
                  fill="none"
                  stroke={INK}
                  strokeWidth="0.8"
                  opacity="0.4"
                  transform={`rotate(${tilt * 0.4} ${anchor.x} ${anchor.y})`}
                />
                {/* Emoji */}
                <text
                  x={anchor.x}
                  y={anchor.y + size / 4}
                  textAnchor="middle"
                  fontSize={size * 0.65}
                >
                  {d.emoji}
                </text>
              </motion.g>
            </motion.g>
          );
        })}
      </AnimatePresence>

      {/* Decorative kawung border at bottom edge */}
      <rect x="0" y="700" width="800" height="20" fill="url(#kawung)" opacity="0.5" />
    </svg>
  );
}
