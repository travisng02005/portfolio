import Svg, { Circle, Line, Polygon, Text as SvgText } from 'react-native-svg';

import type { Rank } from '@/data/content';
import { colors, fonts } from '@/theme';

const value: Record<Rank, number> = { A: 1, B: 0.8, C: 0.6, D: 0.4, E: 0.2 };

// A hexagonal poro-stat chart, like a champion ability sheet.
export function StatRadar({ stats, size = 320 }: { stats: { label: string; rank: Rank }[]; size?: number }) {
  const c = size / 2;
  const r = size * 0.32; // outer radius leaves room for labels
  const n = stats.length;

  // Angle of axis i, starting at the top and going clockwise.
  const point = (i: number, scale: number) => {
    const a = (Math.PI * 2 * i) / n - Math.PI / 2;
    return { x: c + Math.cos(a) * r * scale, y: c + Math.sin(a) * r * scale };
  };
  const toPoints = (scale: (i: number) => number) =>
    stats.map((_, i) => `${point(i, scale(i)).x},${point(i, scale(i)).y}`).join(' ');

  return (
    <Svg width={size} height={size}>
      {[0.2, 0.4, 0.6, 0.8, 1].map((s) => (
        <Polygon key={s} points={toPoints(() => s)} fill="none" stroke={colors.ink} strokeWidth={s === 1 ? 2 : 1} opacity={s === 1 ? 0.9 : 0.2} />
      ))}
      {stats.map((_, i) => (
        <Line key={i} x1={c} y1={c} x2={point(i, 1).x} y2={point(i, 1).y} stroke={colors.ink} strokeWidth={1} opacity={0.2} />
      ))}
      <Polygon points={toPoints((i) => value[stats[i].rank])} fill={colors.sky} fillOpacity={0.75} stroke={colors.ink} strokeWidth={2.5} />
      {stats.map((s, i) => {
        const p = point(i, 1.3);
        return (
          <SvgText key={s.label} x={p.x} y={p.y} fontSize={13} fontFamily={fonts.semibold} fill={colors.ink} textAnchor="middle" alignmentBaseline="middle">
            {s.label} · {s.rank}
          </SvgText>
        );
      })}
      <Circle cx={c} cy={c} r={3} fill={colors.ink} />
    </Svg>
  );
}
