import { useEffect, useRef, type ReactNode } from 'react';
import { Animated, Easing, Platform, type StyleProp, type ViewStyle } from 'react-native';

// Fades + lifts its children into view the first time they scroll on screen.
// On the web it watches the element with an IntersectionObserver; on native it plays right away.
export function Reveal({ children, delay = 0, style }: { children: ReactNode; delay?: number; style?: StyleProp<ViewStyle> }) {
  const p = useRef(new Animated.Value(0)).current;
  const ref = useRef<unknown>(null);

  useEffect(() => {
    const play = () =>
      Animated.timing(p, { toValue: 1, duration: 700, delay, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();

    const el = ref.current as Element | null;
    if (Platform.OS === 'web' && el && typeof IntersectionObserver !== 'undefined' && el.nodeType === 1) {
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            play();
            io.disconnect();
          }
        },
        { threshold: 0.1 },
      );
      io.observe(el);
      return () => io.disconnect();
    }
    play();
  }, [p, delay]);

  return (
    <Animated.View
      ref={ref as never}
      style={[style, { opacity: p, transform: [{ translateY: p.interpolate({ inputRange: [0, 1], outputRange: [40, 0] }) }] }]}>
      {children}
    </Animated.View>
  );
}
