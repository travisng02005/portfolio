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
        {/* Required by Riot's fan-content policy ("Legal Jibber Jabber"): keep this visible on every page. */}
        <View style={styles.legal}>
          <Text style={styles.legalText}>
            This portfolio website was created under Riot Games&apos; &quot;Legal Jibber Jabber&quot; policy using assets owned by Riot Games. Riot
            Games does not endorse or sponsor this project.
          </Text>
          <Text style={styles.legalText}>
            Poro artwork and League of Legends are the property of Riot Games, Inc. All rights reserved.
          </Text>
        </View>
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
  legal: { borderTopWidth: 1, borderTopColor: colors.nightSoft, paddingTop: 20, gap: 6, maxWidth: 760 },
  legalText: { fontFamily: fonts.regular, fontSize: 12, lineHeight: 18, color: colors.fog },
});
