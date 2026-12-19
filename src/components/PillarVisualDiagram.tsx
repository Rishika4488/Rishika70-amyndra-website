import {useState} from 'react';
import {motion} from 'motion/react';
import {WaveInterferenceCanvas} from './WaveInterferenceCanvas';

interface PillarVisualDiagramProps {
  pillarId: string;
  compact?: boolean;
}

/**
 * Intuitive, interactive monochrome concept diagrams for each of Amyndra Labs' 5 pillars.
 */
export function PillarVisualDiagram({pillarId, compact = false}: PillarVisualDiagramProps) {
  const [altMode, setAltMode] = useState(false);

  const ink = '#ffffff';
  const inkSoft = 'rgba(255, 255, 255, 0.84)';
  const inkMuted = 'rgba(255, 255, 255, 0.68)';
  const inkLine = 'rgba(255, 255, 255, 0.28)';
  const surfaceBg = '#0b0b0b';
  const inverseInk = '#000000';
  const blockActiveFill = 'rgba(255, 255, 255, 0.18)';

  const heightClass = compact ? 'h-[250px] sm:h-[270px]' : 'h-[300px] sm:h-[340px]';

  // 01 — Wave-State Hypothesis
  if (pillarId === 'wave-state') {
    return (
      <div className="flex h-full flex-col justify-between bg-page">
        <div className="flex items-center justify-between border-b border-line px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em]">
          <span className="text-ink-secondary">
            {altMode ? 'Conventional · Static Bits' : 'Amyndra · Living Rhythm'}
          </span>
          <button
            type="button"
            onClick={() => setAltMode((v) => !v)}
            className="border border-line-strong px-3 py-1 text-[11px] font-semibold text-ink transition-colors hover:border-ink hover:bg-cta hover:text-cta-ink"
          >
            {altMode ? 'Show Wave-State' : 'Compare: Bits'}
          </button>
        </div>

        <div className={`relative w-full overflow-hidden ${heightClass}`}>
          {altMode ? (
            <svg viewBox="0 0 480 260" className="h-full w-full" aria-label="Static data blocks diagram">
              {Array.from({length: 6}).map((_, row) =>
                Array.from({length: 10}).map((__, col) => {
                  const active = (row * 7 + col * 3) % 3 === 0;
                  return (
                    <g key={`${row}-${col}`}>
                      <rect
                        x={44 + col * 40}
                        y={34 + row * 32}
                        width={28}
                        height={22}
                        fill={active ? blockActiveFill : 'none'}
                        stroke={inkLine}
                        strokeWidth="1.2"
                      />
                      <text
                        x={58 + col * 40}
                        y={49 + row * 32}
                        textAnchor="middle"
                        fill={active ? ink : inkMuted}
                        fontSize="11"
                        fontWeight="600"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {active ? '1' : '0'}
                      </text>
                    </g>
                  );
                })
              )}
              <text
                x="240"
                y="244"
                textAnchor="middle"
                fill={inkSoft}
                fontSize="11"
                fontWeight="600"
                fontFamily="IBM Plex Mono, monospace"
              >
                FROZEN SYMBOLS · COMPUTATION AFTER THE FACT
              </text>
            </svg>
          ) : (
            <>
              <WaveInterferenceCanvas variant="oscillator" frequencyHz={36} coupling={0.95} interactive />
              <div className="pointer-events-none absolute inset-x-0 bottom-3 text-center font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-secondary">
                Move pointer · Continuous oscillatory field before data
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  // 02 — Ego-Free Cognition
  if (pillarId === 'ego-free') {
    return (
      <div className="flex h-full flex-col justify-between bg-page">
        <div className="flex items-center justify-between border-b border-line px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em]">
          <span className="text-ink-secondary">
            {altMode ? 'With Ego · Deflected Reality' : 'Ego-Free · Clear Attention'}
          </span>
          <button
            type="button"
            onClick={() => setAltMode((v) => !v)}
            className="border border-line-strong px-3 py-1 text-[11px] font-semibold text-ink transition-colors hover:border-ink hover:bg-cta hover:text-cta-ink"
          >
            {altMode ? 'Remove Ego Shield' : 'Add Ego Shield'}
          </button>
        </div>

        <div className={`relative flex w-full items-center justify-center p-4 ${heightClass}`}>
          <svg viewBox="0 0 480 260" className="h-full w-full" aria-label="Ego-free attention visual">
            <line x1="30" y1="130" x2="450" y2="130" stroke={inkLine} strokeDasharray="3 5" />

            {[75, 102, 130, 158, 185].map((y, idx) => (
              <g key={y}>
                <motion.path
                  d={
                    altMode
                      ? `M 40 ${y} Q 185 ${y}, 212 ${y < 130 ? y - 28 : y > 130 ? y + 28 : 92}`
                      : `M 40 ${y} L 435 ${y}`
                  }
                  fill="none"
                  stroke={idx === 2 ? ink : inkMuted}
                  strokeWidth={idx === 2 ? '2.2' : '1.4'}
                  initial={false}
                  animate={{pathLength: 1, opacity: 1}}
                  transition={{duration: 0.45}}
                />
                <circle cx="40" cy={y} r="3" fill={inkSoft} />
                {!altMode && <circle cx="435" cy={y} r="3" fill={ink} />}
              </g>
            ))}

            {altMode ? (
              <motion.g initial={{opacity: 0, scale: 0.9}} animate={{opacity: 1, scale: 1}}>
                <circle cx="240" cy="130" r="46" fill={surfaceBg} stroke={ink} strokeWidth="2.4" />
                <circle cx="240" cy="130" r="34" fill="none" stroke={inkMuted} strokeDasharray="4 4" />
                <text
                  x="240"
                  y="134"
                  textAnchor="middle"
                  fill={ink}
                  fontSize="11.5"
                  fontWeight="700"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  EGO SHIELD
                </text>
              </motion.g>
            ) : (
              <motion.g initial={{opacity: 0, scale: 0.9}} animate={{opacity: 1, scale: 1}}>
                <circle cx="240" cy="130" r="44" fill="none" stroke={inkSoft} strokeWidth="1.5" strokeDasharray="3 4" />
                <circle cx="240" cy="130" r="18" fill="none" stroke={inkLine} strokeWidth="1.2" />
                <text
                  x="240"
                  y="212"
                  textAnchor="middle"
                  fill={inkSoft}
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  OPEN ATTENTION · NO DISTORTION
                </text>
              </motion.g>
            )}

            <text x="40" y="45" fill={inkSoft} fontSize="11" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
              TRUTH / SIGNAL
            </text>
            <text x="435" y="45" textAnchor="end" fill={inkSoft} fontSize="11" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
              {altMode ? 'BLOCKED / SYCOPHANCY' : 'CLEAR RESPONSE'}
            </text>
          </svg>
        </div>
      </div>
    );
  }

  // 03 — Agency & Intrinsic Alignment
  if (pillarId === 'agency') {
    return (
      <div className="flex h-full flex-col justify-between bg-page">
        <div className="flex items-center justify-between border-b border-line px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em]">
          <span className="text-ink-secondary">
            {altMode ? 'External Control · Forced Cage' : 'Intrinsic Alignment · Shared Rhythm'}
          </span>
          <button
            type="button"
            onClick={() => setAltMode((v) => !v)}
            className="border border-line-strong px-3 py-1 text-[11px] font-semibold text-ink transition-colors hover:border-ink hover:bg-cta hover:text-cta-ink"
          >
            {altMode ? 'Switch to Resonance' : 'Compare: Forced'}
          </button>
        </div>

        <div className={`relative flex w-full items-center justify-center p-4 ${heightClass}`}>
          <svg viewBox="0 0 480 260" className="h-full w-full" aria-label="Resonance alignment visual">
            {altMode ? (
              <g>
                <rect x="88" y="48" width="304" height="148" fill="none" stroke={inkSoft} strokeWidth="1.8" strokeDasharray="6 4" />
                <motion.path
                  d="M 100 122 L 145 70 L 190 176 L 240 62 L 295 182 L 345 78 L 380 148"
                  fill="none"
                  stroke={ink}
                  strokeWidth="2.2"
                  animate={{x: [0, 3, -3, 0]}}
                  transition={{duration: 1.8, repeat: Infinity, ease: 'easeInOut'}}
                />
                <text x="240" y="34" textAnchor="middle" fill={inkSoft} fontSize="11" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                  EXTERNAL RULES / REWARD CAGE
                </text>
                <text x="240" y="226" textAnchor="middle" fill={inkSoft} fontSize="11" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                  SYSTEM FIGHTS CONSTRAINTS UNDER PRESSURE
                </text>
              </g>
            ) : (
              <g>
                <line x1="36" y1="126" x2="444" y2="126" stroke={inkLine} strokeWidth="1.2" />
                <motion.path
                  d="M 36 126 C 90 54, 140 54, 194 126 C 248 198, 298 198, 352 126 C 388 78, 418 78, 444 126"
                  fill="none"
                  stroke={ink}
                  strokeWidth="2.4"
                  animate={{y: [0, -4, 0, 4, 0]}}
                  transition={{duration: 3.4, repeat: Infinity, ease: 'easeInOut'}}
                />
                <motion.path
                  d="M 36 126 C 90 74, 140 74, 194 126 C 248 178, 298 178, 352 126 C 388 94, 418 94, 444 126"
                  fill="none"
                  stroke={inkMuted}
                  strokeWidth="1.7"
                  strokeDasharray="4 4"
                  animate={{y: [0, -4, 0, 4, 0]}}
                  transition={{duration: 3.4, repeat: Infinity, ease: 'easeInOut'}}
                />
                {[115, 273].map((x) => (
                  <g key={x}>
                    <line x1={x} y1="74" x2={x} y2="178" stroke={inkLine} strokeDasharray="2 3" />
                    <circle cx={x} cy="126" r="4" fill={ink} />
                  </g>
                ))}
                <text x="240" y="36" textAnchor="middle" fill={inkSoft} fontSize="11" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                  HUMAN INTENT &amp; SYSTEM STATE IN PHASE LOCK
                </text>
                <text x="240" y="228" textAnchor="middle" fill={inkSoft} fontSize="11" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                  COHERENCE BY DESIGN · NO CAGE NEEDED
                </text>
              </g>
            )}
          </svg>
        </div>
      </div>
    );
  }

  // 04 — Principium
  if (pillarId === 'principium') {
    return (
      <div className="flex h-full flex-col justify-between bg-page">
        <div className="flex items-center justify-between border-b border-line px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em]">
          <span className="text-ink-secondary">
            {altMode ? 'Standard View · Emergent Top Layer' : 'Principium · Foundation Layer'}
          </span>
          <button
            type="button"
            onClick={() => setAltMode((v) => !v)}
            className="border border-line-strong px-3 py-1 text-[11px] font-semibold text-ink transition-colors hover:border-ink hover:bg-cta hover:text-cta-ink"
          >
            {altMode ? 'Flip to Principium' : 'Compare: Standard'}
          </button>
        </div>

        <div className={`relative flex w-full items-center justify-center p-4 ${heightClass}`}>
          <svg viewBox="0 0 480 260" className="h-full w-full" aria-label="Principium foundation diagram">
            {(altMode
              ? [
                  {y: 44, w: 190, label: 'INTELLIGENCE (BYPRODUCT)', strong: false},
                  {y: 98, w: 250, label: 'COMPUTATION & CODE', strong: false},
                  {y: 152, w: 320, label: 'MATTER & COMPLEXITY', strong: true},
                ]
              : [
                  {y: 44, w: 200, label: 'COMPUTATION & SYMBOLS', strong: false},
                  {y: 98, w: 268, label: 'BIOLOGICAL & ARTIFICIAL MIND', strong: false},
                  {y: 152, w: 350, label: 'INTELLIGENCE (FIRST PRINCIPLE)', strong: true},
                ]
            ).map((layer) => (
              <motion.g
                key={layer.label}
                initial={{opacity: 0, y: 6}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.25}}
              >
                <rect
                  x={(480 - layer.w) / 2}
                  y={layer.y}
                  width={layer.w}
                  height={40}
                  fill={layer.strong ? ink : surfaceBg}
                  stroke={layer.strong ? ink : inkSoft}
                  strokeWidth="1.5"
                />
                <text
                  x="240"
                  y={layer.y + 24}
                  textAnchor="middle"
                  fill={layer.strong ? inverseInk : ink}
                  fontSize="11.5"
                  fontWeight={layer.strong ? '700' : '600'}
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {layer.label}
                </text>
              </motion.g>
            ))}

            <text
              x="240"
              y="228"
              textAnchor="middle"
              fill={inkSoft}
              fontSize="11"
              fontWeight="600"
              fontFamily="IBM Plex Mono, monospace"
            >
              {altMode
                ? 'ASSUMES INTELLIGENCE ONLY APPEARS AT THE END'
                : 'TREATS INTELLIGENCE AS A BASIC PROPERTY OF REALITY'}
            </text>
          </svg>
        </div>
      </div>
    );
  }

  // 05 — Meta-Philosophy & Physics (Self-Reference Loop)
  return (
    <div className="flex h-full flex-col justify-between bg-page">
      <div className="flex items-center justify-between border-b border-line px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em]">
        <span className="text-ink-secondary">Self-Reference · Observer &amp; System</span>
        <button
          type="button"
          onClick={() => setAltMode((v) => !v)}
          className="border border-line-strong px-3 py-1 text-[11px] font-semibold text-ink transition-colors hover:border-ink hover:bg-cta hover:text-cta-ink"
        >
          {altMode ? 'Unified Loop' : 'Split View'}
        </button>
      </div>

      <div className={`relative flex w-full items-center justify-center p-4 ${heightClass}`}>
        <svg viewBox="0 0 480 260" className="h-full w-full" aria-label="Self-reference strange loop diagram">
          {altMode ? (
            <g>
              <circle cx="145" cy="126" r="54" fill="none" stroke={inkSoft} strokeWidth="1.7" />
              <circle cx="335" cy="126" r="54" fill="none" stroke={inkSoft} strokeWidth="1.7" />
              <line x1="205" y1="126" x2="275" y2="126" stroke={inkMuted} strokeWidth="1.4" strokeDasharray="3 4" />
              <text x="145" y="130" textAnchor="middle" fill={ink} fontSize="11.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                OBSERVER
              </text>
              <text x="335" y="130" textAnchor="middle" fill={ink} fontSize="11.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                WORLD
              </text>
              <text x="240" y="226" textAnchor="middle" fill={inkSoft} fontSize="11" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                SEPARATE BOXES MISS SELF-REFERENCE
              </text>
            </g>
          ) : (
            <g>
              <path
                d="M 240 126 C 185 50, 82 58, 82 126 C 82 194, 185 202, 240 126 C 295 50, 398 58, 398 126 C 398 194, 295 202, 240 126 Z"
                fill="none"
                stroke={ink}
                strokeWidth="2.1"
              />
              <path
                d="M 240 126 C 192 66, 104 72, 104 126 C 104 180, 192 186, 240 126 C 288 66, 376 72, 376 126 C 376 180, 288 186, 240 126 Z"
                fill="none"
                stroke={inkMuted}
                strokeWidth="1.3"
                strokeDasharray="3 4"
              />
              <circle cx="240" cy="126" r="5" fill={ink} />
              <text x="144" y="130" textAnchor="middle" fill={ink} fontSize="11.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                MIND
              </text>
              <text x="336" y="130" textAnchor="middle" fill={ink} fontSize="11.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                PHYSICS
              </text>
              <text x="240" y="226" textAnchor="middle" fill={inkSoft} fontSize="11" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                ONE CONTINUOUS LOOP · PARADOX AS STRUCTURE
              </text>
            </g>
          )}
        </svg>
      </div>
    </div>
  );
}
