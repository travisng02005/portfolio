import { useEffect, useRef, type ReactNode } from 'react';
import { Animated, Easing, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import { colors } from '@/theme';

// Wraps decoration that bobs gently up and down.
export function Floaty({ children, style, amp = 12, duration = 3600 }: { children: ReactNode; style?: StyleProp<ViewStyle>; amp?: number; duration?: number }) {
  const t = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(t, { toValue: 1, duration, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(t, { toValue: 0, duration, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [t, duration]);
  const y = t.interpolate({ inputRange: [0, 1], outputRange: [-amp, amp] });
  return (
    <Animated.View pointerEvents="none" style={[{ position: 'absolute' }, style, { transform: [{ translateY: y }] }]}>
      {children}
    </Animated.View>
  );
}

// The two decorations used in the intro band: a soft blob and a dot.
export function Blob({ size, color = colors.sky }: { size: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 200 200">
      <Path fill={color} d="M48 96 C 44 48 92 20 132 36 C 174 53 184 104 160 144 C 135 184 72 184 52 148 C 40 127 50 118 48 96 Z" />
    </Svg>
  );
}
export function Dot({ size, color = colors.snax }: { size: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Circle cx={50} cy={50} r={46} fill={color} />
    </Svg>
  );
}
