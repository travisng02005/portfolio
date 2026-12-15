import { Link, type Href } from 'expo-router';
import { useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';

import { colors, fonts } from '@/theme';

type Tone = 'sky' | 'snax' | 'sun' | 'ink' | 'white' | 'outline' | 'outlineLight';

const look: Record<Tone, { bg: string; fg: string; dot: string; border?: string }> = {
  sky: { bg: colors.sky, fg: colors.ink, dot: colors.ink },
  snax: { bg: colors.snax, fg: colors.ink, dot: colors.ink },
  sun: { bg: colors.sun, fg: colors.ink, dot: colors.ink },
  ink: { bg: colors.ink, fg: colors.snow, dot: colors.snax },
  white: { bg: colors.white, fg: colors.ink, dot: colors.snax },
  outline: { bg: 'transparent', fg: colors.ink, dot: colors.snax, border: colors.ink },
  outlineLight: { bg: 'transparent', fg: colors.snow, dot: colors.snax, border: colors.snow },
};

const smooth = { transitionProperty: 'transform', transitionDuration: '250ms' } as unknown as ViewStyle;

// A pill button with a little dot, like the reference site's calls to action.
// Give it `href` for an in-app route, or `url` for an external link / mailto.
export function Pill({ label, href, url, tone = 'sky' }: { label: string; href?: Href; url?: string; tone?: Tone }) {
  const l = look[tone];
  // Plain-object style + hover state (a function style gets dropped by <Link asChild>).
  const [hovered, setHovered] = useState(false);
  const style = StyleSheet.flatten([
    styles.pill,
    smooth,
    { backgroundColor: l.bg },
    l.border ? { borderWidth: 1.5, borderColor: l.border } : null,
    hovered && { transform: [{ scale: 1.06 }] },
  ]);
  const hover = { onHoverIn: () => setHovered(true), onHoverOut: () => setHovered(false) };
  const inner = (
    <>
      <Text style={[styles.label, { color: l.fg }]}>{label}</Text>
      <View style={[styles.dot, { backgroundColor: l.dot }]} />
    </>
  );

  if (href) {
    return (
      <Link href={href} asChild>
        <Pressable style={style} {...hover}>{inner}</Pressable>
      </Link>
    );
  }
  return (
    <Pressable style={style} {...hover} onPress={() => url && Linking.openURL(url)}>
      {inner}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 24, paddingVertical: 14, borderRadius: 999 },
  label: { fontFamily: fonts.medium, fontSize: 16 },
  dot: { width: 8, height: 8, borderRadius: 4 },
});
