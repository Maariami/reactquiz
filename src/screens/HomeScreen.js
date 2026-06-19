import { ScrollView, View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Layout from '../components/Layout';
import { colors, fonts, spacing, radii } from '../theme/tokens';

export default function HomeScreen() {
  const navigation = useNavigation();

  return (
    <Layout>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.eyebrow}>field guide · vol. 01</Text>

        <Text style={styles.title}>
          Every team has a{' '}
          <Text style={styles.titleEmphasis}>roster</Text>.{'\n'}This is where
          you read it.
        </Text>

        <Text style={styles.body}>
          The Roster is a small directory app built as a course exercise.
          Flip through it like an old card catalog: this page introduces the
          idea, the next holds the actual records — names, usernames,
          emails, and the cities people call home, pulled live from a public
          API.
        </Text>

        <View style={styles.photoCard}>
          <Image
            source={{
              uri: 'https://picsum.photos/seed/roster-archive/760/560',
            }}
            style={styles.photo}
            accessibilityLabel="Stacks of paper records, evoking an archive of personal files"
          />
          <View style={styles.photoTagRow}>
            <Text style={styles.photoTag}>fig. 01</Text>
            <Text style={styles.photoTag}>archive, unsorted</Text>
          </View>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.cta,
            pressed && styles.ctaPressed,
          ]}
          onPress={() => navigation.navigate('Users')}
        >
          <Text style={styles.ctaText}>Open the directory</Text>
          <Text style={styles.ctaArrow}>→</Text>
        </Pressable>
      </ScrollView>
    </Layout>
  );
}

const styles = StyleSheet.create({
  scroll: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
    gap: spacing.md,
  },
  eyebrow: {
    fontFamily: fonts.mono,
    fontSize: 11,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: colors.goldDeep,
    alignSelf: 'flex-start',
    borderBottomWidth: 1,
    borderBottomColor: colors.borderStrong,
    paddingBottom: 4,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 30,
    lineHeight: 36,
    color: colors.ink,
  },
  titleEmphasis: {
    fontFamily: fonts.displayItalic,
    color: colors.mossDeep,
  },
  body: {
    fontFamily: fonts.body,
    fontSize: 15.5,
    lineHeight: 24,
    color: colors.inkSoft,
  },
  photoCard: {
    backgroundColor: colors.paperRaised,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    borderRadius: radii.card,
    padding: spacing.sm,
    marginTop: spacing.xs,
    shadowColor: colors.ink,
    shadowOpacity: 0.15,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 10 },
    elevation: 3,
  },
  photo: {
    width: '100%',
    height: 220,
    borderRadius: 3,
  },
  photoTagRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  photoTag: {
    fontFamily: fonts.mono,
    fontSize: 10.5,
    textTransform: 'uppercase',
    color: colors.inkSoft,
  },
  cta: {
    marginTop: spacing.sm,
    backgroundColor: colors.ink,
    borderRadius: radii.pill,
    paddingVertical: 14,
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  ctaPressed: {
    backgroundColor: colors.mossDeep,
  },
  ctaText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 15,
    color: colors.paperRaised,
  },
  ctaArrow: {
    color: colors.paperRaised,
    fontSize: 15,
  },
});
