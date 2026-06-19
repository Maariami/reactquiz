import { View, Text, StyleSheet } from 'react-native';
import { colors, fonts, spacing } from '../theme/tokens';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <View style={styles.footer}>
      <Text style={styles.line}>The Roster — built for learning, {year}</Text>
      <Text style={[styles.line, styles.mono]}>
        data via jsonplaceholder.typicode.com
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    borderTopWidth: 1,
    borderTopColor: colors.borderStrong,
    backgroundColor: colors.paperRaised,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    gap: 2,
  },
  line: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.inkSoft,
  },
  mono: {
    fontFamily: fonts.mono,
    fontSize: 10,
  },
});
