import { motion, motionValue, useTransform, type MotionValue } from 'framer-motion';
import { WifiOff } from 'lucide-react';

/**
 * Code-built Vooo Chess 3D phone — khara game sarkha board, photo nahi.
 * Scroll progress milala tar knight khara L-move karto, pawn pudhe sarakto:
 * motion manje game kasa khelto tech dakhavte.
 */

type Piece = { glyph: string; col: number; row: number; dark?: boolean };

const PIECES: Piece[] = [
  { glyph: '♜', col: 0, row: 0, dark: true }, { glyph: '♞', col: 2, row: 0, dark: true },
  { glyph: '♛', col: 3, row: 0, dark: true }, { glyph: '♚', col: 4, row: 0, dark: true },
  { glyph: '♝', col: 5, row: 0, dark: true }, { glyph: '♜', col: 7, row: 0, dark: true },
  { glyph: '♟', col: 0, row: 1, dark: true }, { glyph: '♟', col: 1, row: 1, dark: true },
  { glyph: '♟', col: 3, row: 2, dark: true }, { glyph: '♟', col: 5, row: 1, dark: true },
  { glyph: '♟', col: 6, row: 1, dark: true }, { glyph: '♟', col: 7, row: 1, dark: true },
  { glyph: '♙', col: 0, row: 6 }, { glyph: '♙', col: 1, row: 6 },
  { glyph: '♙', col: 2, row: 6 }, { glyph: '♙', col: 5, row: 6 },
  { glyph: '♙', col: 6, row: 6 }, { glyph: '♙', col: 7, row: 6 },
  { glyph: '♖', col: 0, row: 7 }, { glyph: '♗', col: 2, row: 7 },
  { glyph: '♕', col: 3, row: 7 }, { glyph: '♔', col: 4, row: 7 },
  { glyph: '♗', col: 5, row: 7 }, { glyph: '♖', col: 7, row: 7 },
];

function Board({ progress }: { progress?: MotionValue<number> }) {
  // Knight: g1 (col 6,row 7) -> f3 (col 5,row 5). Pawn: e2 (4,6) -> e4 (4,4).
  const knightX = useTransform(progress ?? ZERO, [0.25, 0.55], ['600%', '500%']);
  const knightY = useTransform(progress ?? ZERO, [0.25, 0.55], ['700%', '500%']);
  const knightLift = useTransform(progress ?? ZERO, [0.25, 0.4, 0.55], [1, 1.35, 1]);
  const pawnY = useTransform(progress ?? ZERO, [0.6, 0.85], ['600%', '400%']);
  const glow = useTransform(progress ?? ZERO, [0.5, 0.6], [0, 1]);

  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-xl shadow-[inset_0_0_0_1px_rgba(10,15,30,0.12)]">
      <div className="grid h-full grid-cols-8 grid-rows-8">
        {Array.from({ length: 64 }, (_, i) => {
          const col = i % 8;
          const row = Math.floor(i / 8);
          const darkSq = (col + row) % 2 === 1;
          return (
            <span
              key={i}
              style={{
                background: darkSq
                  ? 'linear-gradient(145deg,#6D5BD0,#5B5BD6)'
                  : 'linear-gradient(145deg,#FFFFFF,#EEF1FB)',
              }}
            />
          );
        })}
      </div>

      {/* Knight jithe land honar, tithe halka orange glow */}
      <motion.span
        aria-hidden="true"
        className="absolute left-0 top-0 h-[12.5%] w-[12.5%] rounded-[4px]"
        style={{
          x: '500%', y: '500%', opacity: glow,
          background: 'rgba(249,115,22,0.45)',
          boxShadow: 'inset 0 0 0 2px #F97316',
        }}
      />

      {PIECES.map((p, i) => (
        <span
          key={i}
          className="absolute left-0 top-0 flex h-[12.5%] w-[12.5%] items-center justify-center leading-none"
          style={{
            transform: `translate(${p.col * 100}%, ${p.row * 100}%)`,
            fontSize: 'clamp(17px, 8.4cqw, 31px)',
            color: p.dark ? '#0A0F1E' : '#FFFFFF',
            textShadow: p.dark
              ? '0 1px 0 rgba(255,255,255,0.35)'
              : '0 1px 2px rgba(10,15,30,0.65), 0 0 1px rgba(10,15,30,0.8)',
          }}
        >
          {p.glyph}
        </span>
      ))}

      {/* Halnara pawn */}
      <motion.span
        className="absolute left-0 top-0 flex h-[12.5%] w-[12.5%] items-center justify-center leading-none text-white"
        style={{
          x: '400%', y: pawnY,
          fontSize: 'clamp(17px, 8.4cqw, 31px)',
          textShadow: '0 1px 2px rgba(10,15,30,0.65), 0 0 1px rgba(10,15,30,0.8)',
        }}
      >
        ♙
      </motion.span>

      {/* Halnara knight — scroll var L-move */}
      <motion.span
        className="absolute left-0 top-0 z-10 flex h-[12.5%] w-[12.5%] items-center justify-center leading-none text-[#F97316]"
        style={{
          x: knightX, y: knightY, scale: knightLift,
          fontSize: 'clamp(18px, 9cqw, 33px)',
          textShadow: '0 2px 4px rgba(10,15,30,0.6), 0 0 1px rgba(10,15,30,0.85)',
        }}
      >
        ♘
      </motion.span>
    </div>
  );
}

/* progress nasel tar sthir board (Home section) — shevatchi sthiti */
const ZERO = motionValue(0.9);

export default function ChessPhone({
  progress,
  className = '',
}: {
  progress?: MotionValue<number>;
  className?: string;
}) {
  const rotateY = useTransform(progress ?? ZERO, [0, 0.5, 1], [-14, 0, 6]);
  const rotateX = useTransform(progress ?? ZERO, [0, 0.5, 1], [8, 0, 2]);

  return (
    <div className={className} style={{ perspective: 1100 }} aria-hidden="true">
      <motion.div
        className="relative mx-auto w-full max-w-[300px] rounded-[38px] bg-[#0A0F1E] p-[10px] shadow-[0_40px_80px_-32px_rgba(10,15,30,0.55)]"
        style={{ rotateY, rotateX, transformStyle: 'preserve-3d' }}
      >
        <div
          className="overflow-hidden rounded-[30px] bg-gradient-to-b from-white to-[#F1F3FC] px-3.5 pb-4 pt-3"
          style={{ containerType: 'inline-size' }}
        >
          <div className="mx-auto mb-3 h-[5px] w-16 rounded-full bg-slate-900/15" />
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="whitespace-nowrap text-[12.5px] font-extrabold sm:text-[14px] leading-tight text-slate-900">
                Vooo Chess 3D
              </p>
              <p className="whitespace-nowrap text-[9.5px] font-semibold sm:text-[10.5px] leading-tight text-slate-500">
                by VOOO LABS
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#7C3AED]/10 px-1.5 py-1 text-[9px] sm:px-2 sm:text-[10px] font-extrabold uppercase tracking-wide text-[#7C3AED]">
              <WifiOff size={11} strokeWidth={2.75} /> Offline
            </span>
          </div>

          <Board progress={progress} />

          <div className="mt-3.5 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[11px] font-extrabold sm:text-[12.5px] text-slate-900">
              <span className="h-2 w-2 rounded-full bg-[#F97316]" />
              Your move
            </span>
            <span className="whitespace-nowrap rounded-full bg-[#0A0F1E] px-2.5 py-1.5 text-[10.5px] font-bold sm:px-3 sm:text-[11.5px] text-white">
              New game
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
