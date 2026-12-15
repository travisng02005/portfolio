import { StyleSheet, Text, View } from 'react-native';

import { Card, Media } from '@/components/Card';
import { Page } from '@/components/Page';
import { Pill } from '@/components/Pill';
import { Reveal } from '@/components/Reveal';
import { projects } from '@/data/content';
import { colors, fonts, micro } from '@/theme';

const tones = [colors.sky, colors.snax, colors.sun, colors.aurora];

export default function Projects() {
  return (
    <Page title="Projects" kicker="Match history" tone="sun">
      <View style={styles.grid}>
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={(i % 2) * 120} style={styles.cell}>
            <Card>
              <Media tone={tones[i % tones.length]} height={220}>
                <Text style={styles.bigNum}>{String(i + 1).padStart(2, '0')}</Text>
                <View style={styles.rank}>
                  <View style={styles.rankDot} />
                  <Text style={[micro, { color: colors.ink, fontSize: 11 }]}>{p.grade}</Text>
                </View>
              </Media>
              <View style={styles.caption}>
                <Text style={styles.name}>{p.name}</Text>
                <Text style={styles.blurb}>{p.blurb}</Text>
                <View style={styles.tags}>
                  {p.tech.map((t) => (
                    <Text key={t} style={styles.tag}>
                      {t}
                    </Text>
                  ))}
                </View>
                <View style={{ flexDirection: 'row', marginTop: 12 }}>
                  <Pill label="View project" url={p.link} tone="ink" />
                </View>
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
  cell: { flexGrow: 1, flexBasis: 420 },
  bigNum: { fontFamily: fonts.medium, fontSize: 130, letterSpacing: -7, color: colors.ink, opacity: 0.9 },
  rank: { position: 'absolute', top: 16, left: 16, flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: colors.white, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 999 },
  rankDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.snax },
  caption: { padding: 20, gap: 8 },
  name: { fontFamily: fonts.medium, fontSize: 30, letterSpacing: -0.9, color: colors.ink },
  blurb: { fontFamily: fonts.regular, fontSize: 16, lineHeight: 24, color: colors.stone },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 6 },
  tag: { fontFamily: fonts.medium, fontSize: 13, color: colors.ink, backgroundColor: colors.mist, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, overflow: 'hidden' },
});
