import { StyleSheet, Text, View } from 'react-native';

import { Card, Media } from '@/components/Card';
import { Page } from '@/components/Page';
import { Reveal } from '@/components/Reveal';
import { hobbies } from '@/data/content';
import { colors, fonts } from '@/theme';

const tones = [colors.sky, colors.snax, colors.sun, colors.aurora, colors.mist, colors.skyDeep];

export default function Hobbies() {
  return (
    <Page title="Hobbies" kicker="ARAM downtime" tone="skyDeep">
      <View style={styles.grid}>
        {hobbies.map((h, i) => (
          <Reveal key={h.name} delay={(i % 3) * 100} style={styles.cell}>
            <Card>
              <Media tone={tones[i % tones.length]} height={170}>
                <Text style={styles.emoji}>{h.icon}</Text>
              </Media>
              <View style={styles.caption}>
                <Text style={styles.name}>{h.name}</Text>
                <Text style={styles.note}>{h.note}</Text>
              </View>
            </Card>
          </Reveal>
        ))}
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 24 },
  cell: { flexGrow: 1, flexBasis: 300 },
  emoji: { fontSize: 76 },
  caption: { padding: 18, gap: 6 },
  name: { fontFamily: fonts.medium, fontSize: 24, letterSpacing: -0.6, color: colors.ink },
  note: { fontFamily: fonts.regular, fontSize: 15, lineHeight: 22, color: colors.stone },
});
