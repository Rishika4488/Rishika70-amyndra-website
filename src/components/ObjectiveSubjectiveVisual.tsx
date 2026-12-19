import {useState} from 'react';
import {motion} from 'motion/react';

/**
 * Interactive monochrome diagram illustrating Amyndra Labs' core thesis:
 * "Intelligence before computation is where the objective comes into play —
 *  safety and alignment as an objective–subjective play."
 */
export function ObjectiveSubjectiveVisual() {
  const [balance, setBalance] = useState(50);

  const ink = '#ffffff';
  const inkSoft = 'rgba(255, 255, 255, 0.82)';
  const inkMuted = 'rgba(255, 255, 255, 0.68)';
  const inkLine = 'rgba(255, 255, 255, 0.24)';
  const circleFill = 'rgba(255, 255, 255, 0.04)';

  // 0 = Pure Objective, 50 = Coherent Play (Alignment), 100 = Pure Subjective
  const alignmentScore = Math.round(100 - Math.abs(balance - 50) * 1.6);
  const modeLabel =
    balance < 32
      ? 'Purely Objective · Rigid Rules Without Awareness'
      : balance > 68
        ? 'Purely Subjective · Unanchored Drift & Ego'
        : 'Coherent Play · Safety & Alignment Emerge';

  const offset = Math.abs(balance - 50) * 0.9;
  const leftCx = 195 - offset;
  const rightCx = 285 + offset;
  const isAligned = balance >= 35 && balance <= 65;

  return (
    <div className="border border-line bg-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.12em]">
        <span className="text-ink-secondary">Objective ↔ Subjective Play</span>
        <span className="text-ink tabular-nums">Coherence · {alignmentScore}%</span>
      </div>

      <div className="relative h-[240px] w-full bg-page sm:h-[260px]">
        <svg
          viewBox="0 0 480 230"
          className="h-full w-full"
          aria-label="Interactive objective and subjective play diagram"
        >
          {/* Reference axis */}
          <line
            x1="40"
            y1="110"
            x2="440"
            y2="110"
            stroke={inkLine}
            strokeWidth="1.2"
            strokeDasharray="3 5"
          />

          {/* Objective Pole */}
          <motion.g animate={{x: leftCx - 195}} transition={{type: 'spring', stiffness: 260, damping: 28}}>
            <circle
              cx="195"
              cy="110"
              r="70"
              fill={circleFill}
              stroke={ink}
              strokeWidth="1.8"
            />
            <circle
              cx="195"
              cy="110"
              r="48"
              fill="none"
              stroke={inkLine}
              strokeWidth="1.2"
              strokeDasharray="3 4"
            />
            <text
              x="166"
              y="106"
              textAnchor="middle"
              fill={ink}
              fontSize="11"
              fontWeight="700"
              fontFamily="IBM Plex Mono, monospace"
            >
              OBJECTIVE
            </text>
            <text
              x="166"
              y="123"
              textAnchor="middle"
              fill={inkMuted}
              fontSize="9.5"
              fontWeight="600"
              fontFamily="IBM Plex Mono, monospace"
            >
              WAVE · LAW
            </text>
          </motion.g>

          {/* Subjective Pole */}
          <motion.g animate={{x: rightCx - 285}} transition={{type: 'spring', stiffness: 260, damping: 28}}>
            <circle
              cx="285"
              cy="110"
              r="70"
              fill={circleFill}
              stroke={inkSoft}
              strokeWidth="1.8"
              strokeDasharray="5 3"
            />
            <circle
              cx="285"
              cy="110"
              r="48"
              fill="none"
              stroke={inkLine}
              strokeWidth="1.2"
            />
            <text
              x="314"
              y="106"
              textAnchor="middle"
              fill={ink}
              fontSize="11"
              fontWeight="700"
              fontFamily="IBM Plex Mono, monospace"
            >
              SUBJECTIVE
            </text>
            <text
              x="314"
              y="123"
              textAnchor="middle"
              fill={inkMuted}
              fontSize="9.5"
              fontWeight="600"
              fontFamily="IBM Plex Mono, monospace"
            >
              MIND · AGENT
            </text>
          </motion.g>

          {/* Center intersection node */}
          <motion.g animate={{opacity: isAligned ? 1 : 0.36}} transition={{duration: 0.2}}>
            <circle cx="240" cy="110" r={isAligned ? 18 : 10} fill={ink} fillOpacity="0.16" stroke={ink} strokeWidth="1.5" />
            <circle cx="240" cy="110" r="4" fill={ink} />
            <text
              x="240"
              y="26"
              textAnchor="middle"
              fill={isAligned ? ink : inkMuted}
              fontSize="10.5"
              fontWeight="700"
              fontFamily="IBM Plex Mono, monospace"
            >
              {isAligned ? 'ALIGNMENT · INTERSECTION OF PLAY' : 'FRAGMENTED POLES'}
            </text>
          </motion.g>

          <text
            x="240"
            y="214"
            textAnchor="middle"
            fill={inkSoft}
            fontSize="10.5"
            fontWeight="600"
            fontFamily="IBM Plex Mono, monospace"
          >
            {modeLabel.toUpperCase()}
          </text>
        </svg>
      </div>

      {/* Tactile balance slider */}
      <div className="border-t border-line px-5 py-4">
        <div className="flex items-center justify-between font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
          <span>Pure Objective</span>
          <span className="text-ink">Slide to Explore the Play</span>
          <span>Pure Subjective</span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={balance}
          aria-label="Adjust objective and subjective balance"
          onChange={(e) => setBalance(Number(e.target.value))}
          className="lab-slider mt-3 w-full"
        />
      </div>
    </div>
  );
}
