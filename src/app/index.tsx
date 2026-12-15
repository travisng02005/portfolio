import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { Blob, Dot, Floaty } from '@/components/Floaty';
import { Card, Media } from '@/components/Card';
import { CardRing } from '@/components/CardRing';
import { Footer } from '@/components/Footer';
import { Pill } from '@/components/Pill';
import { Poro } from '@/components/Poro';
import { Reveal } from '@/components/Reveal';
import { Snow } from '@/components/Snow';
import { Ticker } from '@/components/Ticker';
import { Wave } from '@/components/Wave';
import { hobbies, profile, projects, trips } from '@/data/content';
import { MAX_WIDTH, colors, fonts, micro, useFluid } from '@/theme';

const doors = [
  { href: '/about', title: 'About me', blurb: 'Summoner profile & origin story', emoji: '🐾', tone: colors.snax },
  { href: '/projects', title: 'Projects', blurb: 'Match history', emoji: '🛠️', tone: colors.sun },
  { href: '/travels', title: 'Travels', blurb: 'A tour of Runeterra', emoji: '🗺️', tone: colors.aurora },
  { href: '/hobbies', title: 'Hobbies', blurb: 'ARAM downtime', emoji: '🎮', tone: colors.skyDeep },
] as const;

const pad = (n: number) => String(n).padStart(2, '0');

export default function Home() {
  const { width, height, titleSize, headingSize, compact } = useFluid();
  const reelInset = Math.max(24, (width - MAX_WIDTH) / 2 + 24); // line the reel up with the heading column
  const stats = [
    { n: pad(projects.length), label: 'Projects in the collection' },
    { n: pad(trips.length), label: 'Places on the map' },
    { n: pad(hobbies.length), label: 'Ways I spend my snax breaks' },
  ];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.snow }}>
      {/* HERO: full-bleed sky color, giant name, rotating card ring */}
      <View style={[styles.hero, { minHeight: Math.max(height, 640) }]}>
        <Snow />
        <View style={styles.heroCenter}>
          <Reveal>
            <Poro size={compact ? 90 : 120} />
          </Reveal>
          <Text numberOfLines={1} style={[styles.name, { fontSize: titleSize, lineHeight: titleSize * 0.95, letterSpacing: -titleSize * 0.06 }]}>
            {profile.name.toUpperCase()}
          </Text>
          <Text style={styles.sub}>{profile.epithet}</Text>
          <Text style={styles.heroMicro}>{profile.tagline}</Text>
        </View>
        <CardRing fade={colors.sky} />
      </View>
      <Wave bg={colors.sky} color={colors.snow} />

      {/* INTRO BAND: statement, pills, tally */}
      <View style={styles.band}>
        {!compact && (
          <Floaty style={{ left: -90, top: 40 }} amp={14}>
            <Blob size={220} />
          </Floaty>
        )}
        <Floaty style={{ right: 24, bottom: 120 }} amp={10} duration={2800}>
          <Dot size={compact ? 64 : 92} />
        </Floaty>
        <View style={styles.wrap}>
          <Reveal>
            <View style={styles.eyebrow}>
              <View style={styles.eyebrowDot} />
              <Text style={[micro, { color: colors.ink }]}>Software developer · {profile.location}</Text>
            </View>
            <Text style={[styles.statement, { fontSize: headingSize, lineHeight: headingSize * 1.12, letterSpacing: -headingSize * 0.04 }]}>
              {profile.intro}
            </Text>
          </Reveal>
          <Reveal delay={120} style={styles.pills}>
            <Pill label="See the projects" href="/projects" tone="sky" />
            <Pill label="About me" href="/about" tone="outline" />
          </Reveal>

          <View style={[styles.tally, compact && { flexDirection: 'column', gap: 56 }]}>
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 120} style={{ flex: 1 }}>
                <View style={styles.numWrap}>
                  <Svg viewBox="0 0 220 150" preserveAspectRatio="none" style={styles.ring}>
                    <Path
                      d="M 30 100 C 10 60, 50 18, 112 16 C 176 14, 212 52, 200 94 C 190 128, 130 140, 84 134 C 50 130, 28 116, 24 98"
                      stroke={colors.snax}
                      strokeWidth={4}
                      strokeLinecap="round"
                      fill="none"
                    />
                  </Svg>
                  <Text style={styles.num}>{s.n}</Text>
                </View>
                <Text style={styles.numLabel}>{s.label}</Text>
              </Reveal>
            ))}
          </View>
        </View>
      </View>

      <Ticker text="Poros · Snow · Code · Travel · Snax ·" bg={colors.ink} color={colors.snow} />

      {/* NIGHT REEL: horizontally scrolling cards for each page */}
      <Wave bg={colors.ink} color={colors.night} />
      <View style={styles.night}>
        <View style={styles.wrap}>
          <Reveal>
            <Text style={[micro, { color: colors.sky }]}>The map</Text>
            <Text style={[styles.reelTitle, { fontSize: headingSize + 8 }]}>Choose your champion.</Text>
          </Reveal>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={[styles.reel, { paddingHorizontal: reelInset }]}>
          {doors.map((d, i) => (
            <Reveal key={d.href} delay={i * 100}>
              <Card href={d.href} style={styles.door}>
                <Media tone={d.tone} height={compact ? 190 : 240}>
                  <Text style={styles.doorEmoji}>{d.emoji}</Text>
                  <Text style={styles.doorNum}>{pad(i + 1)}</Text>
                </Media>
                <View style={styles.doorCaption}>
                  <Text style={styles.doorTitle}>{d.title}</Text>
                  <Text style={styles.doorBlurb}>{d.blurb}</Text>
                  <View style={styles.doorOpen}>
                    <Text style={styles.doorOpenText}>Queue up</Text>
                    <View style={styles.eyebrowDot} />
                  </View>
                </View>
              </Card>
            </Reveal>
          ))}
        </ScrollView>
      </View>
      <Footer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hero: { backgroundColor: colors.sky, paddingTop: 100, overflow: 'hidden', justifyContent: 'space-between' },
  heroCenter: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20, paddingBottom: 24, gap: 6 },
  name: { fontFamily: fonts.medium, color: colors.ink, textAlign: 'center', marginTop: 10 },
  sub: { fontFamily: fonts.medium, fontSize: 22, color: colors.ink, opacity: 0.8, marginTop: 14 },
  heroMicro: { ...micro, color: colors.ink, opacity: 0.6, marginTop: 8, textAlign: 'center' },

  band: { backgroundColor: colors.snow, paddingTop: 48, paddingBottom: 72, overflow: 'hidden' },
  wrap: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', paddingHorizontal: 24 },
  eyebrow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 28 },
  eyebrowDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.snax },
  statement: { fontFamily: fonts.medium, color: colors.ink, maxWidth: 900 },
  pills: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 40 },
  tally: { flexDirection: 'row', gap: 40, marginTop: 88 },
  numWrap: { alignSelf: 'flex-start', paddingHorizontal: 28, paddingVertical: 14, justifyContent: 'center' },
  ring: { position: 'absolute', left: 0, top: 0, width: '100%', height: '100%' },
  num: { fontFamily: fonts.medium, fontSize: 88, lineHeight: 92, letterSpacing: -4, color: colors.ink },
  numLabel: { fontFamily: fonts.regular, fontSize: 16, color: colors.stone, marginTop: 14, maxWidth: 240 },

  night: { backgroundColor: colors.night, paddingTop: 24, paddingBottom: 72, gap: 40 },
  reelTitle: { fontFamily: fonts.medium, color: colors.snow, letterSpacing: -2, marginTop: 10 },
  reel: { paddingHorizontal: 24, gap: 20, paddingVertical: 12 },
  door: { width: 320 },
  doorEmoji: { fontSize: 96 },
  doorNum: { ...micro, position: 'absolute', top: 16, left: 18, color: colors.ink },
  doorCaption: { padding: 18, gap: 6 },
  doorTitle: { fontFamily: fonts.medium, fontSize: 26, color: colors.ink, letterSpacing: -0.6 },
  doorBlurb: { fontFamily: fonts.regular, fontSize: 15, color: colors.stone },
  doorOpen: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 10 },
  doorOpenText: { fontFamily: fonts.semibold, fontSize: 14, color: colors.ink },
});
