import Svg, { Circle, Ellipse, G, Path } from 'react-native-svg';

import { colors } from '@/theme';

// A little fluffy snow critter, drawn by hand with SVG shapes.
// Everything is positioned inside a 120x120 viewBox, so `size` scales it cleanly.
export function Poro({ size = 120 }: { size?: number }) {
  const ink = colors.ink;
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      {/* ears */}
      <Ellipse cx={32} cy={30} rx={13} ry={16} fill="#fff" stroke={ink} strokeWidth={3} transform="rotate(-20 32 30)" />
      <Ellipse cx={88} cy={30} rx={13} ry={16} fill="#fff" stroke={ink} strokeWidth={3} transform="rotate(20 88 30)" />
      <Ellipse cx={32} cy={31} rx={6} ry={9} fill={colors.snax} transform="rotate(-20 32 31)" />
      <Ellipse cx={88} cy={31} rx={6} ry={9} fill={colors.snax} transform="rotate(20 88 31)" />
      {/* fluffy body: overlapping circles make a cloud-like outline */}
      <G fill="#fff" stroke={ink} strokeWidth={3}>
        <Circle cx={38} cy={85} r={18} />
        <Circle cx={82} cy={85} r={18} />
        <Circle cx={60} cy={92} r={18} />
        <Circle cx={22} cy={62} r={17} />
        <Circle cx={98} cy={62} r={17} />
        <Circle cx={60} cy={55} r={40} />
      </G>
      {/* cover the inner outlines so the silhouette reads as one fluffy shape */}
      <G fill="#fff">
        <Circle cx={60} cy={58} r={38} />
        <Ellipse cx={60} cy={82} rx={34} ry={18} />
        <Circle cx={30} cy={62} r={13} />
        <Circle cx={90} cy={62} r={13} />
      </G>
      {/* face */}
      <Circle cx={44} cy={58} r={7} fill={ink} />
      <Circle cx={76} cy={58} r={7} fill={ink} />
      <Circle cx={46} cy={55.5} r={2.5} fill="#fff" />
      <Circle cx={78} cy={55.5} r={2.5} fill="#fff" />
      <Ellipse cx={34} cy={70} rx={6} ry={3.5} fill={colors.snax} opacity={0.7} />
      <Ellipse cx={86} cy={70} rx={6} ry={3.5} fill={colors.snax} opacity={0.7} />
      <Ellipse cx={60} cy={66} rx={4.5} ry={3.2} fill={ink} />
      <Path d="M52 72 Q60 80 68 72" stroke={ink} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      <Path d="M57 75.5 Q60 84 63 75.5 Z" fill={colors.snax} />
    </Svg>
  );
}
