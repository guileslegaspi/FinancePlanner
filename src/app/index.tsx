
import { useColorScheme, ScrollView, StyleSheet, Text, View } from 'react-native';

import ScreenContainer from '@/components/screen-container';
import { Colors } from '@/constants/theme';

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme === 'dark' ? 'dark' : 'light'];

  return (
    <ScreenContainer>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View>
          <Text style={[styles.title, { color: colors.text }]}>
            Overview
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Your finances at a glance
          </Text>
        </View>

        <View style={[styles.balanceCard, { backgroundColor: colors.primary }]}>
          <Text style={styles.cardLabel}>Total Balance</Text>
          <Text style={styles.balance}>₱0.00</Text>
          <Text style={styles.cardHint}>Add an account to get started</Text>
        </View>

        <View style={styles.row}>
          <View style={[styles.smallCard, { backgroundColor: colors.backgroundElement, borderColor: colors.border }]}>
            <Text style={[styles.cardLabel, { color: colors.textSecondary }]}>
              Income
            </Text>
            <Text style={[styles.amount, { color: colors.success }]}>
              ₱0.00
            </Text>
            <Text style={[styles.cardHint, { color: colors.textSecondary }]}>
              This month
            </Text>
          </View>

          <View style={[styles.smallCard, { backgroundColor: colors.backgroundElement, borderColor: colors.border }]}>
            <Text style={[styles.cardLabel, { color: colors.textSecondary }]}>
              Expenses
            </Text>
            <Text style={[styles.amount, { color: colors.expense }]}>
              ₱0.00
            </Text>
            <Text style={[styles.cardHint, { color: colors.textSecondary }]}>
              This month
            </Text>
          </View>
        </View>

        <View style={[styles.sectionCard, { backgroundColor: colors.backgroundElement, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Savings Goal
          </Text>
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
            No savings goal yet.
          </Text>
        </View>

        <View style={[styles.sectionCard, { backgroundColor: colors.backgroundElement, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Recent Transactions
          </Text>
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
            No transactions yet.
          </Text>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 16,
    paddingBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 14,
    marginTop: 4,
  },
  balanceCard: {
    padding: 20,
    borderRadius: 16,
  },
  cardLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  balance: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 12,
  },
  cardHint: {
    fontSize: 12,
    marginTop: 8,
    color: '#FFFFFF',
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  smallCard: {
    flex: 1,
    minWidth: 0,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
  },
  amount: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 12,
  },
  sectionCard: {
    padding: 18,
    borderRadius: 16,
    borderWidth: 1,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  emptyText: {
    fontSize: 14,
  },
});
