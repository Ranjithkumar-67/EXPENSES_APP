import React, { useState, useMemo } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Trash2, Filter } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../../contexts/ThemeContext';
import { useExpense, Transaction } from '../../contexts/ExpenseContext';
import { GlassCard } from '../../components/GlassCard';
import { ThemedText } from '../../components/ThemedText';
import { getCategoryById } from '../../constants/categories';

export default function TransactionsScreen() {
  const { theme, isDark } = useTheme();
  const { transactions, deleteTransaction } = useExpense();
  const [filter, setFilter] = useState<'all' | 'income' | 'expense'>('all');

  const filteredTransactions = useMemo(() => {
    const filtered = filter === 'all' 
      ? transactions 
      : transactions.filter(t => t.type === filter);
    
    const grouped: Record<string, Transaction[]> = {};
    filtered.forEach(t => {
      const date = new Date(t.date).toDateString();
      if (!grouped[date]) grouped[date] = [];
      grouped[date].push(t);
    });

    return Object.entries(grouped).sort((a, b) => 
      new Date(b[0]).getTime() - new Date(a[0]).getTime()
    );
  }, [transactions, filter]);

  const handleDelete = (id: string) => {
    if (Platform.OS !== 'web') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    deleteTransaction(id);
  };

  const handleFilterChange = (newFilter: typeof filter) => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    setFilter(newFilter);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <LinearGradient
        colors={isDark
          ? ['#6366F1', '#0F172A']
          : ['#818CF8', '#C7D2FE', '#F8FAFC']
        }
        style={styles.gradient}
      />

      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.header}>
          <ThemedText variant="heading">Transactions</ThemedText>
        </View>

        <View style={styles.filterContainer}>
          <GlassCard style={styles.filterCard}>
            <View style={styles.filterButtons}>
              {(['all', 'income', 'expense'] as const).map(f => (
                <TouchableOpacity
                  key={f}
                  onPress={() => handleFilterChange(f)}
                  style={[
                    styles.filterButton,
                    filter === f && {
                      backgroundColor: theme.primary,
                    },
                  ]}
                >
                  <ThemedText
                    variant="caption"
                    style={{
                      color: filter === f ? '#FFF' : theme.text,
                    }}
                  >
                    {f.charAt(0).toUpperCase() + f.slice(1)}
                  </ThemedText>
                </TouchableOpacity>
              ))}
            </View>
          </GlassCard>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {filteredTransactions.length === 0 && (
            <GlassCard style={styles.emptyState}>
              <Filter size={48} color={theme.textTertiary} />
              <ThemedText variant="title" color="secondary" style={{ marginTop: 16 }}>
                No transactions
              </ThemedText>
              <ThemedText variant="body" color="tertiary" style={{ marginTop: 8 }}>
                Add your first transaction to get started
              </ThemedText>
            </GlassCard>
          )}

          {filteredTransactions.map(([date, txns]) => (
            <View key={date} style={styles.dateGroup}>
              <ThemedText variant="caption" color="secondary" style={styles.dateHeader}>
                {formatDate(date)}
              </ThemedText>
              <View style={styles.transactionsList}>
                {txns.map(txn => (
                  <TransactionItem
                    key={txn.id}
                    transaction={txn}
                    onDelete={() => handleDelete(txn.id)}
                    theme={theme}
                  />
                ))}
              </View>
            </View>
          ))}

          <View style={{ height: 100 }} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

function TransactionItem({ 
  transaction, 
  onDelete, 
  theme 
}: { 
  transaction: Transaction; 
  onDelete: () => void;
  theme: any;
}) {
  const category = getCategoryById(transaction.category, transaction.type);
  const isIncome = transaction.type === 'income';

  return (
    <GlassCard style={styles.transactionCard}>
      <View style={styles.transactionContent}>
        <View style={[
          styles.transactionIcon,
          { backgroundColor: (category?.color || theme.primary) + '20' }
        ]}>
          <ThemedText variant="title">{category?.icon || '💰'}</ThemedText>
        </View>
        
        <View style={styles.transactionInfo}>
          <ThemedText variant="caption">{category?.name || 'Other'}</ThemedText>
          {transaction.subcategory && (
            <ThemedText variant="small" color="tertiary">
              {transaction.subcategory}
            </ThemedText>
          )}
          {transaction.description && (
            <ThemedText variant="small" color="tertiary">
              {transaction.description}
            </ThemedText>
          )}
        </View>

        <View style={styles.transactionRight}>
          <ThemedText
            variant="title"
            style={{
              color: isIncome ? theme.success : theme.error,
            }}
          >
            {isIncome ? '+' : '-'}₹{transaction.amount.toLocaleString('en-IN')}
          </ThemedText>
          
          <TouchableOpacity
            onPress={onDelete}
            style={styles.deleteButton}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Trash2 size={16} color={theme.error} />
          </TouchableOpacity>
        </View>
      </View>
    </GlassCard>
  );
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (date.toDateString() === today.toDateString()) {
    return 'Today';
  } else if (date.toDateString() === yesterday.toDateString()) {
    return 'Yesterday';
  } else {
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: '30%',
  },
  safeArea: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingBottom: 12,
  },
  filterContainer: {
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  filterCard: {
    padding: 4,
  },
  filterButtons: {
    flexDirection: 'row',
    gap: 4,
  },
  filterButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  dateGroup: {
    marginBottom: 20,
  },
  dateHeader: {
    marginBottom: 8,
    marginLeft: 4,
  },
  transactionsList: {
    gap: 8,
  },
  transactionCard: {
    padding: 12,
  },
  transactionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  transactionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  transactionInfo: {
    flex: 1,
    gap: 2,
  },
  transactionRight: {
    alignItems: 'flex-end',
    gap: 8,
  },
  deleteButton: {
    padding: 4,
  },
  emptyState: {
    padding: 48,
    alignItems: 'center',
  },
});
