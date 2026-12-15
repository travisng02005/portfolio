import { useWindowDimensions } from 'react-native';

import { colors } from '@/theme';

// A ring of cards that slowly rotates in 3D, like a carousel seen from inside.
// React Native has no 3D transforms we can rely on, so this file is web-only and uses plain
// <div>s with CSS (`.web.tsx` files are only picked up when building for the web).
const tiles = [
  { e: '❄️', bg: colors.sky },
  { e: '🐾', bg: colors.snax },
  { e: '🗺️', bg: colors.sun },
  { e: '🎮', bg: colors.aurora },
  { e: '📚', bg: colors.mist },
  { e: '📷', bg: colors.skyDeep },
  { e: '🍜', bg: colors.snax },
  { e: '🎧', bg: colors.sun },
];
const COUNT = 24;

export function CardRing({ fade }: { fade: string }) {
  const { width, height } = useWindowDimensions();
  const r = Math.max(300, Math.min(width * 0.5, height * 0.85, 700)); // ring radius
  const w = r * 0.228; // card size

  return (
    <div aria-hidden="true" style={{ position: 'relative', width: '100%', height: w * 1.36 }}>
      <style>{`@keyframes poro-spin{from{transform:rotateY(0)}to{transform:rotateY(360deg)}}
@media (prefers-reduced-motion: reduce){.poro-ring{animation:none!important}}`}</style>
      <div style={{ position: 'absolute', inset: 0, perspective: r * 4.8 }}>
        <div className="poro-ring" style={{ position: 'absolute', inset: 0, transformStyle: 'preserve-3d', animation: 'poro-spin 90s linear infinite' }}>
          {Array.from({ length: COUNT }).map((_, i) => {
            const t = tiles[i % tiles.length];
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: w,
                  height: w,
                  padding: 4,
                  boxSizing: 'border-box',
                  background: '#fff',
                  borderRadius: 13,
                  backfaceVisibility: 'hidden',
                  transform: `translate(-50%, -50%) rotateY(${(i * 360) / COUNT}deg) translateZ(${r}px)`,
                  boxShadow: '0 12px 30px rgba(15,34,56,0.22)',
                }}>
                <div style={{ width: '100%', height: '100%', borderRadius: 9, background: t.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: w * 0.46 }}>
                  {t.e}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* fade the left/right edges into the hero color */}
      <div
        style={{
          position: 'absolute',
          top: '-12%',
          bottom: '-12%',
          left: -1,
          right: -1,
          pointerEvents: 'none',
          background: `linear-gradient(90deg, ${fade} 0, ${fade}00 ${w * 1.5}px, ${fade}00 calc(100% - ${w * 1.5}px), ${fade} 100%)`,
        }}
      />
    </div>
  );
}
