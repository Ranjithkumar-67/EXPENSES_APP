import React from 'react';
import { View, ScrollView, SafeAreaView } from 'react-native';
import { useColorScheme } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';
import { useHabits } from '../../contexts/HabitsContext';
import { GlassCard } from '../../components/GlassCard';
import { ThemedText } from '../../components/ThemedText';

export default function HabitsScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: isDark ? '#111827' : '#f9fafb' }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <GlassCard>
          <ThemedText variant="title">Habits</ThemedText>
          <ThemedText>Build better routines</ThemedText>
        </GlassCard>
      </ScrollView>
    </SafeAreaView>
  );
}
