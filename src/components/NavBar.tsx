import { Link, usePathname, type Href } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, fonts, useFluid } from '@/theme';

const links: { href: Href; label: string }[] = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/travels', label: 'Travels' },
  { href: '/hobbies', label: 'Hobbies' },
  { href: '/resume', label: 'Resume' },
];

// A floating pill "dock" that sits on top of every page.
export function NavBar() {
  const pathname = usePathname();
  const { compact } = useFluid();
  const insets = useSafeAreaInsets();

  return (
    <View pointerEvents="box-none" style={[styles.wrap, { top: 14 + insets.top }]}>
      <View style={styles.dock}>
        {!compact && (
          <View style={styles.brand}>
            <View style={styles.brandDot} />
            <Text style={styles.brandText}>Travis</Text>
          </View>
        )}
        {links.map(({ href, label }) => {
          const active = href === '/' ? pathname === '/' : pathname.startsWith(String(href));
          return (
            <Link key={String(href)} href={href} asChild>
              <Pressable style={StyleSheet.flatten([styles.link, compact && styles.linkCompact, active && styles.linkActive])}>
                <Text style={[styles.linkText, compact && { fontSize: 12 }, active && styles.linkTextActive]}>{label}</Text>
              </Pressable>
            </Link>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'absolute', left: 0, right: 0, alignItems: 'center', zIndex: 50 },
  dock: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 999,
    padding: 6,
    gap: 2,
    boxShadow: '0 10px 34px rgba(15,34,56,0.16)',
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingLeft: 14, paddingRight: 10 },
  brandDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.snax },
  brandText: { fontFamily: fonts.semibold, fontSize: 15, color: colors.ink },
  link: { paddingHorizontal: 16, paddingVertical: 9, borderRadius: 999 },
  linkCompact: { paddingHorizontal: 8, paddingVertical: 8 },
  linkActive: { backgroundColor: colors.ink },
  linkText: { fontFamily: fonts.medium, fontSize: 14, color: colors.ink },
  linkTextActive: { color: colors.snow },
});
