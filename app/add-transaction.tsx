import React from 'react';
import { View, ScrollView, SafeAreaView } from 'react-native';
import { useColorScheme } from 'react-native';
import { ThemeProvider } from '../contexts/ThemeContext';
import { ExpenseProvider, useExpense } from '../contexts/ExpenseContext';
import { GlassCard } from '../components/GlassCard';
import { ThemedText } from '../components/ThemedText';
import { EXPENSE_CATEGORIES } from '../constants/categories';

export default function AddTransactionScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: isDark ? '#111827' : '#f9fafb' }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <GlassCard>
          <ThemedText variant="title">Add Transaction</ThemedText>
          <ThemedText>Record a new expense or income</ThemedText>
        </GlassCard>
      </ScrollView>
    </SafeAreaView>
  );
}
