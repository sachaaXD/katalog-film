// Import tema dan navigasi untuk aplikasi.
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

// Ambil hook untuk mendeteksi mode gelap atau terang.
import { useColorScheme } from '@/hooks/use-color-scheme';

// Pengaturan navigasi jalur root.
export const unstable_settings = {
  anchor: '(tabs)',
};

// RootLayout adalah komponen dasar aplikasi.
// Ia membungkus seluruh aplikasi dengan ThemeProvider untuk tema warna.
export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      {/* Stack adalah tumpukan layar untuk navigasi.
          Pertama masuk ke group tab, kedua membuka modal jika diperlukan. */}
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      {/* StatusBar mengatur warna bar atas perangkat secara otomatis. */}
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
