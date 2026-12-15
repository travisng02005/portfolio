import { StyleSheet, Text, View } from 'react-native';

import { Page } from '@/components/Page';
import { Reveal } from '@/components/Reveal';
import { trips } from '@/data/content';
import { colors, fonts, micro, useFluid } from '@/theme';

export default function Travels() {
  const { compact } = useFluid();
  return (
    <Page title="Travels" kicker="A tour of Runeterra" tone="aurora">
      <View>
        {trips.map((t, i) => (
          <Reveal key={t.place} delay={i * 80}>
            <View style={[styles.row, compact && { flexDirection: 'column', gap: 8 }]}>
              <View style={styles.yearCol}>
                <Text style={styles.year}>{t.year}</Text>
                <Text style={[micro, { color: colors.stone }]}>Stop {String(i + 1).padStart(2, '0')}</Text>
              </View>
              <View style={styles.main}>
                <View style={styles.placeRow}>
                  <View style={styles.dot} />
                  <Text style={styles.place}>{t.place}</Text>
                </View>
                <Text style={styles.note}>{t.note}</Text>
              </View>
            </View>
          </Reveal>
        ))}
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 32, borderTopWidth: 1, borderTopColor: colors.mist, paddingVertical: 36 },
  yearCol: { width: 240, gap: 6 },
  year: { fontFamily: fonts.medium, fontSize: 72, lineHeight: 72, letterSpacing: -4, color: colors.ink },
  main: { flex: 1, gap: 10, justifyContent: 'center' },
  placeRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  dot: { width: 12, height: 12, borderRadius: 6, backgroundColor: colors.snax },
  place: { fontFamily: fonts.medium, fontSize: 38, letterSpacing: -1.2, color: colors.ink },
  note: { fontFamily: fonts.regular, fontSize: 18, lineHeight: 27, color: colors.stone, maxWidth: 640 },
});
