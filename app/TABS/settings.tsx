import React from 'react';
import { View, ScrollView, SafeAreaView } from 'react-native';
import { useColorScheme } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';
import { useExpense } from '../../contexts/ExpenseContext';
import { GlassCard } from '../../components/GlassCard';
import { ThemedText } from '../../components/ThemedText';

export default function SettingsScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: isDark ? '#111827' : '#f9fafb' }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <GlassCard>
          <ThemedText variant="title">Settings</ThemedText>
          <ThemedText>Customize your experience</ThemedText>
        </GlassCard>
      </ScrollView>
    </SafeAreaView>
  );
}
