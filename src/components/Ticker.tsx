import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';

import { colors, fonts } from '@/theme';

// An endless scrolling strip of text. We render the text twice and slide left by exactly one copy's width,
// then loop, so the seam is invisible.
export function Ticker({ text, bg = colors.ink, color = colors.snow, speed = 70 }: { text: string; bg?: string; color?: string; speed?: number }) {
  const [w, setW] = useState(0);
  const x = useRef(new Animated.Value(0)).current;
  const unit = `${text}   ${text}   ${text}   ${text}   `;

  useEffect(() => {
    if (!w) return;
    x.setValue(0);
    const loop = Animated.loop(Animated.timing(x, { toValue: -w, duration: (w / speed) * 1000, easing: Easing.linear, useNativeDriver: true }));
    loop.start();
    return () => loop.stop();
  }, [w, speed, x]);

  const style = [styles.text, { color }];
  return (
    <View style={[styles.wrap, { backgroundColor: bg }]}>
      <Animated.View style={[styles.row, { transform: [{ translateX: x }] }]}>
        <Text numberOfLines={1} onLayout={(e) => setW(e.nativeEvent.layout.width)} style={style}>
          {unit}
        </Text>
        <Text numberOfLines={1} style={style}>
          {unit}
        </Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { overflow: 'hidden', paddingVertical: 20 },
  row: { flexDirection: 'row', alignSelf: 'flex-start' },
  text: { flexShrink: 0, fontFamily: fonts.medium, fontSize: 28, letterSpacing: 1.5, textTransform: 'uppercase' },
});
