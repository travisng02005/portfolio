import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';

import { colors } from '@/theme';

// A snowflake that falls and fades. A good first look at React Native's Animated API:
//   1. create an Animated.Value (it lives outside the render cycle)
//   2. drive it with Animated.loop / timing
//   3. bind it to a style prop on an Animated.* component
function Flake({ left, size, delay, color, glyph }: { left: string; size: number; delay: number; color: string; glyph: string }) {
  const t = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(t, { toValue: 1, duration: 5000, easing: Easing.linear, useNativeDriver: true }),
        Animated.timing(t, { toValue: 0, duration: 0, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [t, delay]);

  const y = t.interpolate({ inputRange: [0, 1], outputRange: [-20, 320] });
  const x = t.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, 14, 0] });
  const opacity = t.interpolate({ inputRange: [0, 0.15, 0.8, 1], outputRange: [0, 0.95, 0.9, 0] });
  const rot = t.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });

  return (
    <Animated.Text
      style={[
        styles.flake,
        { left: left as `${number}%`, fontSize: size, color },
        { opacity, transform: [{ translateY: y }, { translateX: x }, { rotate: rot }] },
      ]}>
      {glyph}
    </Animated.Text>
  );
}

export function Snow() {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Flake left="6%" size={26} delay={0} color={colors.white} glyph="❄" />
      <Flake left="18%" size={16} delay={1800} color={colors.skyDeep} glyph="❅" />
      <Flake left="33%" size={22} delay={900} color={colors.white} glyph="❆" />
      <Flake left="52%" size={18} delay={2700} color={colors.skyDeep} glyph="❄" />
      <Flake left="68%" size={28} delay={400} color={colors.white} glyph="❅" />
      <Flake left="82%" size={20} delay={2200} color={colors.skyDeep} glyph="❆" />
      <Flake left="93%" size={24} delay={1300} color={colors.white} glyph="❄" />
    </View>
  );
}

const styles = StyleSheet.create({
  flake: { position: 'absolute', top: 0 },
});
