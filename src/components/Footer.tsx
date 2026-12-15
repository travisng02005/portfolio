import { StyleSheet, Text, View } from 'react-native';

import { profile } from '@/data/content';
import { MAX_WIDTH, colors, fonts, micro, useFluid } from '@/theme';
import { Pill } from './Pill';
import { Reveal } from './Reveal';

// Dark closing section with the contact links. Shared by every page.
export function Footer() {
  const { titleSize } = useFluid();
  const size = Math.round(titleSize * 0.85);
  return (
    <View style={styles.footer}>
      <View style={styles.wrap}>
        <Reveal>
          <Text style={[micro, { color: colors.sky }]}>Say hello</Text>
          <Text style={[styles.big, { fontSize: size, lineHeight: size * 0.95, letterSpacing: -size * 0.06 }]}>LET&apos;S CHAT.</Text>
        </Reveal>
        <View style={styles.pills}>
          <Pill label="Email me" url={`mailto:${profile.email}`} tone="snax" />
          <Pill label="GitHub" url={profile.github} tone="outlineLight" />
          <Pill label="LinkedIn" url={profile.linkedin} tone="outlineLight" />
        </View>
        <Text style={styles.small}>
          © {new Date().getFullYear()} {profile.name} · {profile.location} · 🐾 No poros were harmed
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: { backgroundColor: colors.night, paddingTop: 40, paddingBottom: 40 },
  wrap: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', paddingHorizontal: 24, gap: 28 },
  big: { fontFamily: fonts.medium, color: colors.snow, marginTop: 12 },
  pills: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  small: { fontFamily: fonts.regular, fontSize: 13, color: colors.fog, marginTop: 16 },
});
