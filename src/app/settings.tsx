
import ScreenContainer from '@/components/screen-container';
import { Colors } from '@/constants/theme';
import { StyleSheet, Text } from 'react-native';

export default function SettingsScreen() {
  return (
    <ScreenContainer>
      <Text style={[styles.title, { color: Colors.light.text }]}>Settings</Text>
      <Text style={[styles.subtitle, { color: Colors.light.textSecondary }]}>
        Customize your experience
      </Text>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 28, fontWeight: 'bold' },
  subtitle: { marginTop: 8, fontSize: 16 },
});
