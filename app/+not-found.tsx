import { Stack, useRouter } from 'expo-router';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useColorScheme } from 'react-native';

export default function NotFoundScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const router = useRouter();

  return (
    <>
      <Stack.Screen options={{ title: 'Oops!' }} />
      <View style={{ ...styles.container, backgroundColor: isDark ? '#111827' : '#f9fafb' }}>
        <Text style={{ ...styles.title, color: isDark ? '#f9fafb' : '#111827' }}>
          Page Not Found
        </Text>
        <Text style={{ ...styles.description, color: isDark ? '#d1d5db' : '#6b7280' }}>
          The page you're looking for doesn't exist.
        </Text>
        <Pressable
          style={{ ...styles.button, backgroundColor: isDark ? '#3b82f6' : '#2563eb' }}
          onPress={() => router.replace('/')}
        >
          <Text style={styles.buttonText}>Go to Home</Text>
        </Pressable>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
  },
  button: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
