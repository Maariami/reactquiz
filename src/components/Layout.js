import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from './Header';
import Footer from './Footer';
import { colors } from '../theme/tokens';

export default function Layout({ children }) {
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <Header />
      <View style={styles.body}>{children}</View>
      <Footer />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  body: {
    flex: 1,
  },
});
