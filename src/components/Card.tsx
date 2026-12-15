import { Link, type Href } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors } from '@/theme';

const smooth = { transitionProperty: 'transform', transitionDuration: '350ms' } as unknown as ViewStyle;

// A white rounded card. Pass `href` to make the whole card a link; it lifts on hover (web).
export function Card({ children, href, style }: { children: ReactNode; href?: Href; style?: StyleProp<ViewStyle> }) {
  // Hover is tracked in state so `style` stays a plain object. (expo-router's <Link asChild>
  // can't forward a function-valued style, which silently dropped the card's styling.)
  const [hovered, setHovered] = useState(false);
  if (!href) return <View style={[styles.card, style]}>{children}</View>;
  return (
    <Link href={href} asChild>
      <Pressable
        onHoverIn={() => setHovered(true)}
        onHoverOut={() => setHovered(false)}
        style={StyleSheet.flatten([styles.card, smooth, style, hovered && { transform: [{ translateY: -8 }] }])}>
        {children}
      </Pressable>
    </Link>
  );
}

// The colored picture area at the top of a card.
export function Media({ tone, height = 200, children }: { tone: string; height?: number; children?: ReactNode }) {
  return <View style={[styles.media, { backgroundColor: tone, height }]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 24,
    padding: 8,
    boxShadow: '0 2px 0 rgba(15,34,56,0.04), 0 18px 40px rgba(15,34,56,0.09)',
  },
  media: { borderRadius: 16, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
});
