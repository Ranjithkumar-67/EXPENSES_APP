import React from 'react';
import { Text, TextStyle, TextProps } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

type TextVariant = 'small' | 'body' | 'heading' | 'title' | 'caption' | 'subtitle';
type TextColor = 'primary' | 'secondary' | 'tertiary' | 'success' | 'warning' | 'error' | 'muted';

interface ThemedTextProps extends TextProps {
  variant?: TextVariant;
  color?: TextColor;
  style?: TextStyle;
  children: React.ReactNode;
}

export function ThemedText({
  variant = 'body',
  color = 'primary',
  style,
  children,
  ...props
}: ThemedTextProps) {
  const { isDark } = useTheme();

  const getVariantStyle = (variant: TextVariant): TextStyle => {
    switch (variant) {
      case 'small':
        return { fontSize: 12, lineHeight: 16 };
      case 'body':
        return { fontSize: 16, lineHeight: 24 };
      case 'heading':
        return { fontSize: 20, fontWeight: '600', lineHeight: 28 };
      case 'title':
        return { fontSize: 24, fontWeight: 'bold', lineHeight: 32 };
      case 'caption':
        return { fontSize: 14, lineHeight: 20 };
      default:
        return { fontSize: 16, lineHeight: 24 };
    }
  };

  const getColorStyle = (color: TextColor): TextStyle => {
    const colors = {
      primary: isDark ? '#f9fafb' : '#111827',
      secondary: isDark ? '#d1d5db' : '#6b7280',
      tertiary: isDark ? '#9ca3af' : '#9ca3af',
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444',
      muted: isDark ? '#6b7280' : '#9ca3af',
    };
    return { color: colors[color] };
  };

  return (
    <Text
      style={[
        getVariantStyle(variant),
        getColorStyle(color),
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
}
