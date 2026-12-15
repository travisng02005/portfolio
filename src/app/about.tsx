import { StyleSheet, Text, View } from 'react-native';

import { Card } from '@/components/Card';
import { Page } from '@/components/Page';
import { Reveal } from '@/components/Reveal';
import { StatRadar } from '@/components/StatRadar';
import { facts, poroStats, profile } from '@/data/content';
import { colors, fonts, micro, useFluid } from '@/theme';

export default function About() {
  const { headingSize, compact } = useFluid();
  return (
    <Page title="About me" kicker="Summoner profile" tone="snax">
      <View style={[styles.row, compact && { flexDirection: 'column' }]}>
        <Reveal style={{ flex: 1.2 }}>
          <Text style={[styles.statement, { fontSize: headingSize, lineHeight: headingSize * 1.12, letterSpacing: -headingSize * 0.04 }]}>
            {profile.bio[0]}
          </Text>
          {profile.bio.slice(1).map((p, i) => (
            <Text key={i} style={styles.p}>
              {p}
            </Text>
          ))}
        </Reveal>
        <Reveal delay={150} style={{ flex: 1 }}>
          <Card style={styles.radarCard}>
            <Text style={[micro, { color: colors.stone }]}>Poro stats</Text>
            <Text style={styles.epithet}>{profile.epithet}</Text>
            <StatRadar stats={poroStats} />
          </Card>
        </Reveal>
      </View>

      <View>
        {facts.map((f, i) => (
          <Reveal key={f.k} delay={i * 80}>
            <View style={styles.fact}>
              <Text style={[micro, { color: colors.stone, flex: 1 }]}>{f.k}</Text>
              <Text style={styles.factValue}>{f.v}</Text>
            </View>
          </Reveal>
        ))}
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 40, alignItems: 'flex-start' },
  statement: { fontFamily: fonts.medium, color: colors.ink },
  p: { fontFamily: fonts.regular, fontSize: 18, lineHeight: 28, color: colors.stone, marginTop: 20 },
  radarCard: { alignItems: 'center', padding: 28, gap: 6 },
  epithet: { fontFamily: fonts.medium, fontSize: 26, color: colors.ink, letterSpacing: -0.6, marginBottom: 6 },
  fact: { flexDirection: 'row', alignItems: 'center', borderTopWidth: 1, borderTopColor: colors.mist, paddingVertical: 22 },
  factValue: { flex: 2, fontFamily: fonts.medium, fontSize: 22, color: colors.ink, letterSpacing: -0.4 },
});
