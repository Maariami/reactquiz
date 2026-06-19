import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { colors, fonts, spacing, radii } from '../theme/tokens';

function NavLink({ label, index, routeName, isActive }) {
  const navigation = useNavigation();

  return (
    <Pressable
      onPress={() => navigation.navigate(routeName)}
      style={({ pressed }) => [
        styles.navLink,
        isActive && styles.navLinkActive,
        pressed && styles.navLinkPressed,
      ]}
    >
      <Text style={[styles.navIndex, isActive && styles.navIndexActive]}>
        {index}
      </Text>
      <Text style={[styles.navLabel, isActive && styles.navLabelActive]}>
        {label}
      </Text>
    </Pressable>
  );
}

export default function Header() {
  const route = useRoute();

  return (
    <View style={styles.header}>
      <View style={styles.brand}>
        <View style={styles.brandMark}>
          <Text style={styles.brandMarkText}>TR</Text>
        </View>
        <View>
          <Text style={styles.brandTitle}>The Roster</Text>
          <Text style={styles.brandSub}>a small directory of people</Text>
        </View>
      </View>

      <View style={styles.nav}>
        <NavLink
          label="Home"
          index="01"
          routeName="Home"
          isActive={route.name === 'Home'}
        />
        <NavLink
          label="Users"
          index="02"
          routeName="Users"
          isActive={route.name === 'Users'}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.paperRaised,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderStrong,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flexShrink: 1,
  },
  brandMark: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandMarkText: {
    fontFamily: fonts.mono,
    fontSize: 12,
    color: colors.ink,
  },
  brandTitle: {
    fontFamily: fonts.display,
    fontSize: 17,
    color: colors.ink,
  },
  brandSub: {
    fontFamily: fonts.mono,
    fontSize: 9.5,
    color: colors.inkSoft,
    marginTop: 1,
  },
  nav: {
    flexDirection: 'row',
    gap: 6,
  },
  navLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.sm,
    paddingVertical: 7,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  navLinkPressed: {
    borderColor: colors.borderStrong,
  },
  navLinkActive: {
    backgroundColor: colors.ink,
    borderColor: colors.ink,
  },
  navIndex: {
    fontFamily: fonts.mono,
    fontSize: 10,
    color: colors.borderStrong,
  },
  navIndexActive: {
    color: colors.gold,
  },
  navLabel: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 13,
    color: colors.inkSoft,
  },
  navLabelActive: {
    color: colors.paperRaised,
  },
});
