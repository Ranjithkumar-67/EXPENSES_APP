import React from 'react';
import { StyleSheet, View, ViewStyle, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { useTheme } from '../contexts/ThemeContext';

type GlassCardProps = {
  children: React.ReactNode;
  style?: ViewStyle;
  intensity?: number;
};

export function GlassCard({ children, style, intensity }: GlassCardProps) {
  const { theme, isDark } = useTheme();

  if (Platform.OS === 'web') {
    return (
      <View style={[
        styles.cardWeb,
        {
          backgroundColor: theme.surfaceGlass,
          borderColor: theme.border,
        },
        style
      ]}>
        {children}
      </View>
    );
  }

  return (
    <View style={[styles.container, style]}>
      <BlurView
        intensity={intensity ?? (isDark ? 60 : 80)}
        tint={isDark ? 'dark' : 'light'}
        style={styles.blur}
      >
        <View style={[
          styles.content,
          {
            backgroundColor: isDark 
              ? 'rgba(30, 41, 59, 0.3)' 
              : 'rgba(255, 255, 255, 0.3)',
            borderColor: isDark 
              ? 'rgba(255, 255, 255, 0.1)' 
              : 'rgba(0, 0, 0, 0.05)',
          }
        ]}>
          {children}
        </View>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  blur: {
    borderRadius: 20,
  },
  content: {
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
  },
  cardWeb: {
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
  },
});
