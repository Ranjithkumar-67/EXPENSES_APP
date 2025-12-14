import React from 'react';
import { View, ScrollView, SafeAreaView } from 'react-native';
import { useColorScheme } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';
import { useTasks } from '../../contexts/TasksContext';
import { GlassCard } from '../../components/GlassCard';
import { ThemedText } from '../../components/ThemedText';

export default function TasksScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: isDark ? '#111827' : '#f9fafb' }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <GlassCard>
          <ThemedText variant="title">Tasks</ThemedText>
          <ThemedText>Manage your tasks and to-dos</ThemedText>
        </GlassCard>
      </ScrollView>
    </SafeAreaView>
  );
}
