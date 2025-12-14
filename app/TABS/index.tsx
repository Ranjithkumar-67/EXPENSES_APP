import React from 'react';
import { View, ScrollView, SafeAreaView } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';
import { GlassCard } from '../../components/GlassCard';
import { ThemedText } from '../../components/ThemedText';

export default function HomeScreen() {
  const { isDark } = useTheme();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: isDark ? '#111827' : '#f9fafb' }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <GlassCard>
          <ThemedText variant="title">Welcome to UniPocket</ThemedText>
          <ThemedText>Your personal finance companion</ThemedText>
        </GlassCard>

        <GlassCard style={{ marginTop: 20 }}>
          <ThemedText variant="heading">Quick Actions</ThemedText>
          <View style={{ marginTop: 10 }}>
            <ThemedText>• Track your expenses</ThemedText>
            <ThemedText>• Monitor your habits</ThemedText>
            <ThemedText>• Manage your tasks</ThemedText>
            <ThemedText>• Take notes</ThemedText>
          </View>
        </GlassCard>
      </ScrollView>
    </SafeAreaView>
  );
}
