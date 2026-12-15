import { useEffect, useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';

import { Page } from '@/components/Page';
import { Pill } from '@/components/Pill';
import { Reveal } from '@/components/Reveal';
import { resume } from '@/data/content';
import { colors, fonts, micro, useFluid } from '@/theme';

type Entry = { title: string; sub?: string; date?: string; place?: string; bullets: string[] };

// One resume section: a small label on the left, entries on the right.
function Section({ label, children }: { label: string; children: React.ReactNode }) {
  const { compact } = useFluid();
  return (
    <Reveal>
      <View style={[styles.section, compact && { flexDirection: 'column', gap: 18 }]}>
        <Text style={[micro, styles.sectionLabel]}>{label}</Text>
        <View style={styles.sectionBody}>{children}</View>
      </View>
    </Reveal>
  );
}

function EntryBlock({ e }: { e: Entry }) {
  return (
    <View style={styles.entry}>
      <View style={styles.entryHead}>
        <Text style={styles.entryTitle}>{e.title}</Text>
        {e.date ? <Text style={styles.entryDate}>{e.date}</Text> : null}
      </View>
      {e.sub || e.place ? (
        <Text style={styles.entrySub}>{[e.sub, e.place].filter(Boolean).join(' · ')}</Text>
      ) : null}
      {e.bullets.map((b, i) => (
        <View key={i} style={styles.bulletRow}>
          <View style={styles.bulletDot} />
          <Text style={styles.bullet}>{b}</Text>
        </View>
      ))}
    </View>
  );
}

export default function Resume() {
  // The PDF is a plain file in public/. On the web we check it exists so the
  // button only shows up once you've added it. (Native apps skip this.)
  const [hasPdf, setHasPdf] = useState<boolean | null>(null);
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    fetch(resume.file, { method: 'HEAD' })
      .then((r) => setHasPdf(r.ok && (r.headers.get('content-type') ?? '').includes('pdf')))
      .catch(() => setHasPdf(false));
  }, []);

  return (
    <Page title="Resume" kicker="The short version" tone="sky">
      {hasPdf ? (
        <View style={styles.actions}>
          <Pill label="Download PDF" url={resume.file} tone="ink" />
        </View>
      ) : hasPdf === false ? (
        <View style={styles.hint}>
          <Text style={styles.hintText}>
            📄 Add your resume PDF at <Text style={styles.hintCode}>public/resume.pdf</Text> and a Download button will appear here.
          </Text>
        </View>
      ) : null}

      <Section label="Education">
        {resume.education.map((e) => (
          <EntryBlock key={e.title} e={e} />
        ))}
      </Section>

      <Section label="Skills">
        {resume.skills.map((g) => (
          <View key={g.label} style={styles.skillGroup}>
            <Text style={styles.skillLabel}>{g.label}</Text>
            <View style={styles.tags}>
              {g.items.map((t) => (
                <Text key={t} style={styles.tag}>
                  {t}
                </Text>
              ))}
            </View>
          </View>
        ))}
      </Section>

      <Section label="Experience">
        {resume.experience.map((e) => (
          <EntryBlock key={e.title} e={e} />
        ))}
      </Section>

      <Section label="Leadership">
        {resume.leadership.map((e) => (
          <EntryBlock key={e.title} e={e} />
        ))}
      </Section>
    </Page>
  );
}

const styles = StyleSheet.create({
  actions: { flexDirection: 'row' },
  hint: { borderWidth: 1.5, borderStyle: 'dashed', borderColor: colors.fog, borderRadius: 20, padding: 18 },
  hintText: { fontFamily: fonts.regular, fontSize: 15, color: colors.stone },
  hintCode: { fontFamily: fonts.semibold, color: colors.ink },

  section: { flexDirection: 'row', gap: 32, borderTopWidth: 1, borderTopColor: colors.mist, paddingTop: 32, paddingBottom: 8 },
  sectionLabel: { width: 200, color: colors.stone, paddingTop: 6 },
  sectionBody: { flex: 1, gap: 36 },

  entry: { gap: 8 },
  entryHead: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', columnGap: 16 },
  entryTitle: { fontFamily: fonts.medium, fontSize: 26, letterSpacing: -0.8, color: colors.ink, flexShrink: 1 },
  entryDate: { fontFamily: fonts.medium, fontSize: 14, color: colors.stone },
  entrySub: { fontFamily: fonts.medium, fontSize: 16, color: colors.skyDeep, marginBottom: 4 },
  bulletRow: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  bulletDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.snax, marginTop: 10 },
  bullet: { flex: 1, fontFamily: fonts.regular, fontSize: 16, lineHeight: 25, color: colors.stone },

  skillGroup: { gap: 10 },
  skillLabel: { fontFamily: fonts.semibold, fontSize: 15, color: colors.ink },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: { fontFamily: fonts.medium, fontSize: 13, color: colors.ink, backgroundColor: colors.mist, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, overflow: 'hidden' },
});
