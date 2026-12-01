
import ScreenContainer from '@/components/screen-container';
import { Colors } from '@/constants/theme';
import { StyleSheet, Text } from 'react-native';

export default function FinanceScreen() {
  return (
    <ScreenContainer>
      <Text style={[styles.title, { color: Colors.light.text }]}>Finance</Text>
      <Text style={[styles.subtitle, { color: Colors.light.textSecondary }]}>
        Manage your money
      </Text>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 28, fontWeight: 'bold' },
  subtitle: { marginTop: 8, fontSize: 16 },
});
