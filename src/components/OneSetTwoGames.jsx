import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { homeContent } from '../content/home';
import './OneSetTwoGames.css';

// Nine Men's Morris 9 positions per colour + 3 spare positions per colour
const MORRIS_RED = [
  { x: 60, y: 65 },
  { x: 150, y: 65 },
  { x: 240, y: 65 },
  { x: 90, y: 95 },
  { x: 150, y: 95 },
  { x: 210, y: 95 },
  { x: 120, y: 125 },
  { x: 180, y: 125 },
  { x: 60, y: 155 },
  // 3 spare
  { x: 75, y: 312 },
  { x: 103, y: 312 },
  { x: 131, y: 312 },
];

const MORRIS_DARK = [
  { x: 60, y: 245 },
  { x: 150, y: 245 },
  { x: 240, y: 245 },
  { x: 90, y: 215 },
  { x: 150, y: 215 },
  { x: 210, y: 215 },
  { x: 120, y: 185 },
  { x: 180, y: 185 },
  { x: 240, y: 155 },
  // 3 spare
  { x: 169, y: 312 },
  { x: 197, y: 312 },
  { x: 225, y: 312 },
];

// 8x8 Chessboard top-left = (400, 45), square size = 30 -> 240x240
const BOARD_X = 400;
const BOARD_Y = 45;
const SQ = 30;

function getDarkSquareCenters(rows) {
  const pts = [];
  for (const r of rows) {
    for (let c = 0; c < 8; c++) {
      if ((r + c) % 2 === 1) {
        pts.push({
          x: BOARD_X + c * SQ + SQ / 2,
          y: BOARD_Y + r * SQ + SQ / 2,
        });
      }
    }
  }
  return pts;
}

const DRAUGHTS_RED = getDarkSquareCenters([0, 1, 2]);
const DRAUGHTS_DARK = getDarkSquareCenters([5, 6, 7]);

export default function OneSetTwoGames() {
  const [mode, setMode] = useState('morris'); // 'morris' | 'draughts'
  const shouldReduceMotion = useReducedMotion();

  const pieces = [
    ...MORRIS_RED.map((m, i) => ({
      id: `red-${i}`,
      color: '#B2573A',
      stroke: '#FBF6EC',
      morris: m,
      draughts: DRAUGHTS_RED[i],
    })),
    ...MORRIS_DARK.map((m, i) => ({
      id: `dark-${i}`,
      color: '#33261D',
      stroke: '#C29A3F',
      morris: m,
      draughts: DRAUGHTS_DARK[i],
    })),
  ];

  const chessSquares = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const isDark = (r + c) % 2 === 1;
      chessSquares.push(
        <rect
          key={`${r}-${c}`}
          x={BOARD_X + c * SQ}
          y={BOARD_Y + r * SQ}
          width={SQ}
          height={SQ}
          fill={isDark ? '#5A3A24' : '#F6EDDD'}
        />
      );
    }
  }

  return (
    <section className="section section-soft" aria-labelledby="one-set-heading">
      <div className="container">
        <div className="section-header centered">
          <span className="eyebrow">{homeContent.oneSetSection.eyebrow}</span>
          <h2 id="one-set-heading">{homeContent.oneSetSection.title}</h2>
          <hr className="gold-divider centered" />
          <p className="section-lead">{homeContent.oneSetSection.description}</p>
        </div>

        <div className="one-set-card card">
          <div className="one-set-controls">
            <div className="mode-toggle" role="group" aria-label="Select game layout">
              <button
                type="button"
                className={`toggle-btn ${mode === 'morris' ? 'active' : ''}`}
                aria-pressed={mode === 'morris'}
                onClick={() => setMode('morris')}
              >
                Nine Men’s Morris (18 + 6 spare)
              </button>
              <button
                type="button"
                className={`toggle-btn ${mode === 'draughts' ? 'active' : ''}`}
                aria-pressed={mode === 'draughts'}
                onClick={() => setMode('draughts')}
              >
                Draughts on Chessboard (All 24)
              </button>
            </div>

            <div className="piece-counter" aria-live="polite">
              {mode === 'morris' ? (
                <span>
                  <strong>18 pieces</strong> on Morris board (9 per colour) · <strong>6 spare</strong> in drawer
                </span>
              ) : (
                <span>
                  <strong>All 24 pieces</strong> on Chessboard (12 per colour on dark squares)
                </span>
              )}
            </div>
          </div>

          <div className="one-set-svg-wrap">
            <svg
              viewBox="0 0 680 345"
              className="one-set-svg"
              role="img"
              aria-label={
                mode === 'morris'
                  ? '18 pieces placed on the Nine Men’s Morris board and 6 spare pieces in the tray'
                  : 'All 24 pieces placed on the dark squares of the 8 by 8 chessboard for Draughts'
              }
            >
              {/* Left: Nine Men's Morris Board */}
              <g opacity={mode === 'morris' ? 1 : 0.45}>
                <text x="150" y="28" textAnchor="middle" className="svg-board-label">
                  Nine Men’s Morris Page
                </text>
                <rect x="42" y="45" width="216" height="220" rx="8" fill="#F6EDDD" stroke="#C29A3F" strokeWidth="1.5" />
                <rect x="60" y="65" width="180" height="180" fill="none" stroke="#5A3A24" strokeWidth="2.5" />
                <rect x="90" y="95" width="120" height="120" fill="none" stroke="#5A3A24" strokeWidth="2.5" />
                <rect x="120" y="125" width="60" height="60" fill="none" stroke="#5A3A24" strokeWidth="2.5" />
                <line x1="150" y1="65" x2="150" y2="125" stroke="#5A3A24" strokeWidth="2.5" />
                <line x1="150" y1="185" x2="150" y2="245" stroke="#5A3A24" strokeWidth="2.5" />
                <line x1="60" y1="155" x2="120" y2="155" stroke="#5A3A24" strokeWidth="2.5" />
                <line x1="180" y1="155" x2="240" y2="155" stroke="#5A3A24" strokeWidth="2.5" />

                {/* Spare tray */}
                <rect x="52" y="294" width="196" height="36" rx="8" fill="#E8D7B8" stroke="#C29A3F" strokeWidth="1.2" />
                <text x="150" y="286" textAnchor="middle" className="svg-sub-label">
                  Spare tray (6 pieces)
                </text>
              </g>

              {/* Center arrow */}
              <g opacity="0.7">
                <line x1="292" y1="165" x2="358" y2="165" stroke="#C29A3F" strokeWidth="2" strokeDasharray="5 4" />
                <polygon
                  points={mode === 'draughts' ? '364,165 354,159 354,171' : '286,165 296,159 296,171'}
                  fill="#B2573A"
                />
              </g>

              {/* Right: Chessboard */}
              <g opacity={mode === 'draughts' ? 1 : 0.45}>
                <text x="520" y="28" textAnchor="middle" className="svg-board-label">
                  Chess Board Page (for Draughts)
                </text>
                <rect x={BOARD_X - 6} y={BOARD_Y - 6} width={252} height={252} rx="6" fill="#432A19" stroke="#C29A3F" strokeWidth="1.5" />
                {chessSquares}
              </g>

              {/* Animated 24 pieces */}
              {pieces.map((p, idx) => {
                const target = mode === 'morris' ? p.morris : p.draughts;
                return (
                  <motion.g
                    key={p.id}
                    initial={false}
                    animate={{ x: target.x, y: target.y }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : {
                            type: 'spring',
                            stiffness: 170,
                            damping: 22,
                            delay: idx * 0.012,
                          }
                    }
                  >
                    <circle
                      cx={0}
                      cy={0}
                      r={10.5}
                      fill={p.color}
                      stroke={p.stroke}
                      strokeWidth="1.5"
                    />
                    <circle
                      cx={0}
                      cy={0}
                      r={5.5}
                      fill="none"
                      stroke={p.stroke}
                      strokeWidth="0.8"
                      opacity="0.65"
                    />
                  </motion.g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
