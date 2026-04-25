"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Daun, LEAF_ANCHOR_POINTS, SIZE_BY_EMOSI, THEMES } from "@/lib/mock";

type Props = {
  daun: Daun[];
  manifestoReady: boolean;
  hasManifesto: boolean;
  onTrunkClick: () => void;
};

export function Tree({ daun, manifestoReady, hasManifesto, onTrunkClick }: Props) {
  return (
    <svg
      viewBox="0 0 800 700"
      className="w-full max-w-3xl mx-auto"
      style={{ filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.06))" }}
    >
      {/* Sky gradient */}
      <defs>
        <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="100%" stopColor="#d1fae5" />
        </linearGradient>
        <radialGradient id="ground" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#a16207" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#a16207" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="800" height="700" fill="url(#sky)" rx="24" />

      {/* Distant hills */}
      <ellipse cx="200" cy="620" rx="280" ry="60" fill="#86efac" opacity="0.4" />
      <ellipse cx="600" cy="640" rx="320" ry="70" fill="#86efac" opacity="0.5" />

      {/* Ground shadow */}
      <ellipse cx="400" cy="640" rx="280" ry="40" fill="url(#ground)" />

      {/* Trunk */}
      <path
        d="M 400 640 Q 380 540 395 440 Q 410 340 395 240 Q 385 180 400 140"
        stroke="#78350f"
        strokeWidth="38"
        strokeLinecap="round"
        fill="none"
      />

      {/* Branches */}
      <path d="M 395 380 Q 320 340 240 320" stroke="#78350f" strokeWidth="14" strokeLinecap="round" fill="none" />
      <path d="M 400 320 Q 480 290 580 280" stroke="#78350f" strokeWidth="14" strokeLinecap="round" fill="none" />
      <path d="M 393 240 Q 320 200 250 220" stroke="#78350f" strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d="M 400 200 Q 480 170 560 190" stroke="#78350f" strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d="M 395 460 Q 460 470 540 460" stroke="#78350f" strokeWidth="12" strokeLinecap="round" fill="none" />
      <path d="M 393 460 Q 320 470 250 470" stroke="#78350f" strokeWidth="12" strokeLinecap="round" fill="none" />

      {/* Trunk button (manifesto trigger / view) */}
      {(manifestoReady || hasManifesto) && (
        <motion.g
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          onClick={onTrunkClick}
          style={{ cursor: "pointer" }}
        >
          <motion.circle
            cx="400"
            cy="540"
            r="50"
            fill="#fef3c7"
            stroke="#f59e0b"
            strokeWidth="3"
            animate={hasManifesto ? {} : {
              scale: [1, 1.08, 1],
              filter: ["drop-shadow(0 0 0 #f59e0b)", "drop-shadow(0 0 20px #f59e0b)", "drop-shadow(0 0 0 #f59e0b)"]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <text x="400" y="535" textAnchor="middle" fontSize="22" fontWeight="bold" fill="#92400e">
            ✨
          </text>
          <text x="400" y="558" textAnchor="middle" fontSize="11" fontWeight="600" fill="#78350f">
            {hasManifesto ? "Lihat Manifesto" : "Manifesto Siap"}
          </text>
        </motion.g>
      )}

      {/* Leaves */}
      <AnimatePresence>
        {daun.map((d) => {
          const anchor = LEAF_ANCHOR_POINTS[d.posisi_index % LEAF_ANCHOR_POINTS.length];
          const size = SIZE_BY_EMOSI[d.kekuatan_emosi];
          const theme = THEMES[d.tema];

          return (
            <motion.g
              key={d.id}
              initial={{ scale: 0, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 180, damping: 14, duration: 0.7 }}
              style={{ transformOrigin: `${anchor.x}px ${anchor.y}px` }}
            >
              <motion.g
                animate={{ rotate: [-2, 2, -2] }}
                transition={{ duration: 4 + (d.posisi_index % 3), repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: `${anchor.x}px ${anchor.y}px` }}
              >
                <circle cx={anchor.x} cy={anchor.y} r={size / 2} fill={theme.warna} opacity="0.25" />
                <circle cx={anchor.x} cy={anchor.y} r={size / 2.5} fill={theme.warna} opacity="0.4" />
                <text
                  x={anchor.x}
                  y={anchor.y + size / 4}
                  textAnchor="middle"
                  fontSize={size * 0.7}
                >
                  {d.emoji}
                </text>
              </motion.g>
            </motion.g>
          );
        })}
      </AnimatePresence>
    </svg>
  );
}
