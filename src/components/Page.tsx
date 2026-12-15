import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { MAX_WIDTH, colors, fonts, micro, useFluid } from '@/theme';
import { Footer } from './Footer';
import { Snow } from './Snow';
import { Wave } from './Wave';

type Tone = 'sky' | 'snax' | 'sun' | 'aurora' | 'skyDeep';

// Shared wrapper for every inner page: colored hero with a giant title,
// a wavy edge into a light content band, then a wavy edge into the dark footer.
export function Page({ title, kicker, tone = 'sky', children }: { title: string; kicker?: string; tone?: Tone; children: ReactNode }) {
  const { titleSize } = useFluid();
  const heroColor = colors[tone];
  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      <View style={[styles.hero, { backgroundColor: heroColor }]}>
        <Snow />
        {kicker ? (
          <View style={styles.kickerRow}>
            <View style={styles.kickerDot} />
            <Text style={[micro, { color: colors.ink }]}>{kicker}</Text>
          </View>
        ) : null}
        <Text numberOfLines={1} style={[styles.title, { fontSize: titleSize, lineHeight: titleSize * 0.95, letterSpacing: -titleSize * 0.06 }]}>
          {title.toUpperCase()}
        </Text>
      </View>
      <Wave bg={heroColor} color={colors.snow} />
      <View style={styles.body}>
        <View style={styles.wrap}>{children}</View>
      </View>
      <Wave bg={colors.snow} color={colors.night} />
      <Footer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: colors.snow },
  content: { flexGrow: 1 },
  hero: { paddingTop: 140, paddingBottom: 40, paddingHorizontal: 24, alignItems: 'center', overflow: 'hidden' },
  kickerRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 18 },
  kickerDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.ink },
  title: { fontFamily: fonts.medium, color: colors.ink, textAlign: 'center' },
  body: { backgroundColor: colors.snow, paddingTop: 24, paddingBottom: 64 },
  wrap: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', paddingHorizontal: 24, gap: 28 },
});
