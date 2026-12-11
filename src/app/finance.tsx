
import { desc, eq } from 'drizzle-orm';
import { useEffect, useState } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useColorScheme,
} from 'react-native';

import ScreenContainer from '@/components/screen-container';
import { Colors } from '@/constants/theme';
import { db } from '@/database/database';
import { accounts } from '@/database/schema';
import { formatCurrency, toCentavos } from '@/utils/currency';

const accountTypes = ['Cash', 'E-wallet', 'Bank'];

export default function FinanceScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme === 'dark' ? 'dark' : 'light'];

  const [selectedAccount, setSelectedAccount] =
    useState<(typeof accounts.$inferSelect) | null>(null);

  const [menuVisible, setMenuVisible] = useState(false);
  const [typeDropdownVisible, setTypeDropdownVisible] = useState(false);

  const [accountList, setAccountList] = useState<
    (typeof accounts.$inferSelect)[]
  >([]);

  const [modalVisible, setModalVisible] = useState(false);
  const [name, setName] = useState('');
  const [type, setType] = useState('');
  const [balance, setBalance] = useState('');

  async function loadAccounts() {
    const result = await db
      .select()
      .from(accounts)
      .orderBy(desc(accounts.id));

    setAccountList(result);
  }

  useEffect(() => {
    loadAccounts().catch(console.error);
  }, []);

  function resetForm() {
    setName('');
    setType('');
    setBalance('');
    setTypeDropdownVisible(false);
  }

  async function handleAddAccount() {
    const amount = Number(balance);

    if (!name.trim() || !type || !balance.trim()) {
      Alert.alert('Missing information', 'Please complete all fields.');
      return;
    }

    if (!Number.isFinite(amount) || amount < 0) {
      Alert.alert('Invalid balance', 'Please enter a valid amount.');
      return;
    }

    try {
      await db.insert(accounts).values({
        name: name.trim(),
        type,
        openingBalance: toCentavos(amount),
      });

      await loadAccounts();
      resetForm();
      setModalVisible(false);
    } catch {
      Alert.alert('Error', 'Could not save the account.');
    }
  }

  function openAccount(account: typeof accounts.$inferSelect) {
    setSelectedAccount(account);
    setMenuVisible(true);
  }

  function openEditAccount() {
    if (!selectedAccount) return;

    setName(selectedAccount.name);
    setType(selectedAccount.type);
    setBalance((selectedAccount.openingBalance / 100).toString());
    setTypeDropdownVisible(false);

    setMenuVisible(false);
    setModalVisible(true);
  }

  async function handleEditAccount() {
    if (!selectedAccount) return;

    const amount = Number(balance);

    if (!name.trim() || !type || !balance.trim()) {
      Alert.alert('Missing information', 'Please complete all fields.');
      return;
    }

    if (!Number.isFinite(amount) || amount < 0) {
      Alert.alert('Invalid balance', 'Please enter a valid amount.');
      return;
    }

    try {
      await db
        .update(accounts)
        .set({
          name: name.trim(),
          type,
          openingBalance: toCentavos(amount),
        })
        .where(eq(accounts.id, selectedAccount.id));

      await loadAccounts();
      resetForm();
      setSelectedAccount(null);
      setModalVisible(false);
    } catch {
      Alert.alert('Error', 'Could not update the account.');
    }
  }

  function handleDeleteAccount() {
    if (!selectedAccount) return;

    Alert.alert(
      'Delete Account',
      `Are you sure you want to delete ${selectedAccount.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await db
                .delete(accounts)
                .where(eq(accounts.id, selectedAccount.id));

              await loadAccounts();
              setSelectedAccount(null);
              setMenuVisible(false);
            } catch {
              Alert.alert(
                'Cannot Delete Account',
                'This account may have existing transactions linked to it.',
              );
            }
          },
        },
      ],
    );
  }

  return (
    <ScreenContainer>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <View>
            <Text style={[styles.title, { color: colors.text }]}>
              Finance
            </Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Manage your accounts
            </Text>
          </View>

          <Pressable
            style={[styles.addButton, { backgroundColor: colors.primary }]}
            onPress={() => {
              resetForm();
              setSelectedAccount(null);
              setModalVisible(true);
            }}
          >
            <Text style={styles.addButtonText}>+ Add Account</Text>
          </Pressable>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Your Accounts
          </Text>

          {accountList.length === 0 ? (
            <View
              style={[
                styles.emptyCard,
                {
                  backgroundColor: colors.backgroundElement,
                  borderColor: colors.border,
                },
              ]}
            >
              <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                No accounts yet. Add one to get started.
              </Text>
            </View>
          ) : (
            accountList.map((account) => (
              <View
                key={account.id}
                style={[
                  styles.accountCard,
                  {
                    backgroundColor: colors.backgroundElement,
                    borderColor: colors.border,
                  },
                ]}
              >
                <View style={styles.accountInfo}>
                  <View>
                    <Text style={[styles.accountName, { color: colors.text }]}>
                      {account.name}
                    </Text>
                    <Text
                      style={[
                        styles.accountType,
                        { color: colors.textSecondary },
                      ]}
                    >
                      {account.type}
                    </Text>
                  </View>

                  <View style={styles.accountActions}>
                    <Text style={[styles.accountBalance, { color: colors.text }]}>
                      {formatCurrency(account.openingBalance)}
                    </Text>

                    <Pressable onPress={() => openAccount(account)}>
                      <Text
                        style={[
                          styles.menuButton,
                          { color: colors.textSecondary },
                        ]}
                      >
                        ⋮
                      </Text>
                    </Pressable>
                  </View>
                </View>
              </View>
            ))
          )}
        </View>
      </ScrollView>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => {
          resetForm();
          setSelectedAccount(null);
          setModalVisible(false);
        }}
      >
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.modalContent,
              { backgroundColor: colors.backgroundElement },
            ]}
          >
            <Text style={[styles.modalTitle, { color: colors.text }]}>
              {selectedAccount ? 'Edit Account' : 'Add Account'}
            </Text>

            <Text style={[styles.label, { color: colors.text }]}>
              Account Name
            </Text>
            <TextInput
              style={[
                styles.input,
                { color: colors.text, borderColor: colors.border },
              ]}
              placeholder="e.g. BPI"
              placeholderTextColor={colors.textSecondary}
              value={name}
              onChangeText={setName}
            />

            <Text style={[styles.label, { color: colors.text }]}>
              Account Type
            </Text>

            <View style={styles.dropdownContainer}>
              <Pressable
                style={[
                  styles.dropdownTrigger,
                  {
                    borderColor: colors.border,
                    backgroundColor: colors.backgroundElement,
                  },
                ]}
                onPress={() =>
                  setTypeDropdownVisible(!typeDropdownVisible)
                }
              >
                <Text
                  style={{
                    color: type ? colors.text : colors.textSecondary,
                    fontSize: 16,
                  }}
                >
                  {type || 'Select account type'}
                </Text>

                <Text style={{ color: colors.textSecondary }}>
                  {typeDropdownVisible ? '▲' : '▼'}
                </Text>
              </Pressable>

              {typeDropdownVisible && (
                <View
                  style={[
                    styles.dropdown,
                    {
                      backgroundColor: colors.backgroundElement,
                      borderColor: colors.border,
                    },
                  ]}
                >
                  {accountTypes.map((option) => (
                    <Pressable
                      key={option}
                      style={[
                        styles.dropdownItem,
                        type === option && {
                          backgroundColor: colors.backgroundSelected,
                        },
                      ]}
                      onPress={() => {
                        setType(option);
                        setTypeDropdownVisible(false);
                      }}
                    >
                      <Text style={{ color: colors.text, fontSize: 16 }}>
                        {option}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              )}
            </View>

            <Text style={[styles.label, { color: colors.text }]}>
              Starting Balance (₱)
            </Text>
            <TextInput
              style={[
                styles.input,
                { color: colors.text, borderColor: colors.border },
              ]}
              placeholder="0.00"
              placeholderTextColor={colors.textSecondary}
              keyboardType="decimal-pad"
              value={balance}
              onChangeText={setBalance}
            />

            <View style={styles.modalActions}>
              <Pressable
                onPress={() => {
                  resetForm();
                  setSelectedAccount(null);
                  setModalVisible(false);
                }}
                style={styles.cancelButton}
              >
                <Text
                  style={{
                    color: colors.textSecondary,
                    fontWeight: '600',
                  }}
                >
                  Cancel
                </Text>
              </Pressable>

              <Pressable
                onPress={
                  selectedAccount ? handleEditAccount : handleAddAccount
                }
                style={[
                  styles.saveButton,
                  { backgroundColor: colors.primary },
                ]}
              >
                <Text style={styles.addButtonText}>
                  {selectedAccount ? 'Save Changes' : 'Save Account'}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        visible={menuVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}
      >
        <Pressable
          style={styles.menuOverlay}
          onPress={() => setMenuVisible(false)}
        >
          <View
            style={[
              styles.menuContent,
              { backgroundColor: colors.backgroundElement },
            ]}
          >
            <Text style={[styles.menuTitle, { color: colors.text }]}>
              {selectedAccount?.name}
            </Text>

            <Pressable style={styles.menuItem} onPress={openEditAccount}>
              <Text style={{ color: colors.text }}>Edit Account</Text>
            </Pressable>

            <Pressable
              style={styles.menuItem}
              onPress={() => {
                setMenuVisible(false);
                Alert.alert(
                  'Coming Soon',
                  'Transaction creation will be implemented next.',
                );
              }}
            >
              <Text style={{ color: colors.text }}>Add a Transaction</Text>
            </Pressable>

            <Pressable style={styles.menuItem} onPress={handleDeleteAccount}>
              <Text style={{ color: colors.expense }}>Delete Account</Text>
            </Pressable>
          </View>
        </Pressable>
      </Modal>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 24,
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 14,
    marginTop: 4,
  },
  addButton: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 10,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  emptyCard: {
    padding: 20,
    borderRadius: 14,
    borderWidth: 1,
  },
  emptyText: {
    fontSize: 14,
    textAlign: 'center',
  },
  accountCard: {
    padding: 18,
    borderRadius: 14,
    borderWidth: 1,
  },
  accountInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  accountActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  accountName: {
    fontSize: 16,
    fontWeight: '600',
  },
  accountType: {
    fontSize: 13,
    marginTop: 4,
  },
  accountBalance: {
    fontSize: 17,
    fontWeight: 'bold',
  },
  menuButton: {
    fontSize: 24,
    paddingHorizontal: 6,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: '#00000080',
    justifyContent: 'center',
    padding: 24,
  },
  modalContent: {
    padding: 22,
    borderRadius: 18,
    gap: 10,
    overflow: 'visible',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginBottom: 8,
  },
  dropdownContainer: {
    position: 'relative',
    zIndex: 10,
    marginBottom: 8,
  },
  dropdownTrigger: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
  },
  dropdown: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    marginTop: 4,
    borderWidth: 1,
    borderRadius: 10,
    overflow: 'hidden',
    elevation: 8,
    zIndex: 20,
  },
  dropdownItem: {
    padding: 14,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 10,
    marginTop: 12,
  },
  cancelButton: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    justifyContent: 'center',
  },
  saveButton: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 10,
  },
  menuOverlay: {
    flex: 1,
    backgroundColor: '#00000080',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  menuContent: {
    width: '100%',
    maxWidth: 320,
    padding: 18,
    borderRadius: 16,
    gap: 4,
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    padding: 10,
    marginBottom: 4,
  },
  menuItem: {
    padding: 14,
    borderRadius: 8,
  },
});
