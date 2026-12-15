import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

// A wavy divider between two color fields.
// `bg` is the color above the wave, `color` is the color of the section below it.
export function Wave({ bg, color, height = 56 }: { bg: string; color: string; height?: number }) {
  return (
    <View pointerEvents="none" style={{ backgroundColor: bg, height, width: '100%' }}>
      <Svg width="100%" height="100%" viewBox="0 0 1440 90" preserveAspectRatio="none" style={{ position: 'absolute', bottom: -1 }}>
        <Path
          d="M0 48 C 120 12 240 12 360 44 C 480 76 600 76 720 44 C 840 12 960 12 1080 44 C 1200 76 1320 76 1440 48 L1440 90 L0 90 Z"
          fill={color}
        />
      </Svg>
    </View>
  );
}
