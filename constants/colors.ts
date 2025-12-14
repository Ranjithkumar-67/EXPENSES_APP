export type Theme = {
  background: string;
  surface: string;
  surfaceGlass: string;
  text: string;
  textSecondary: string;
  textTertiary: string;
  primary: string;
  secondary: string;
  success: string;
  error: string;
  warning: string;
  border: string;
  borderLight: string;
};

export const LightTheme: Theme = {
  background: '#FFFFFF',
  surface: '#F8FAFC',
  surfaceGlass: 'rgba(255, 255, 255, 0.8)',
  text: '#1E293B',
  textSecondary: '#64748B',
  textTertiary: '#94A3B8',
  primary: '#3B82F6',
  secondary: '#6366F1',
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  border: '#E2E8F0',
  borderLight: '#F1F5F9',
};

export const DarkTheme: Theme = {
  background: '#0F172A',
  surface: '#1E293B',
  surfaceGlass: 'rgba(30, 41, 59, 0.8)',
  text: '#F8FAFC',
  textSecondary: '#CBD5E1',
  textTertiary: '#64748B',
  primary: '#60A5FA',
  secondary: '#818CF8',
  success: '#34D399',
  error: '#F87171',
  warning: '#FBBF24',
  border: '#334155',
  borderLight: '#475569',
};
