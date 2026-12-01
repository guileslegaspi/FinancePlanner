
import ScreenContainer from '@/components/screen-container';
import { Colors } from '@/constants/theme';
import { StyleSheet, Text } from 'react-native';

export default function HomeScreen() {
  const colors = Colors.light;

  return (
    <ScreenContainer>
      <Text style={[styles.title, { color: colors.text }]}>Home</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        Welcome to FinancePlanner
      </Text>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  subtitle: {
    marginTop: 8,
    fontSize: 16,
  },
});
