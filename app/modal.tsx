import { Link } from 'expo-router';
import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

// Halaman modal yang muncul di atas halaman utama.
// Modal adalah jendela kecil yang muncul di atas layar utama.
export default function ModalScreen() {
  return (
    // ThemedView memberi latar yang sesuai tema terang/gelap.
    <ThemedView style={styles.container}>
      <ThemedText type="title">This is a modal</ThemedText>
      {/* Link menuju halaman utama, dismissTo menutup modal. */}
      <Link href="/" dismissTo style={styles.link}>
        <ThemedText type="link">Go to home screen</ThemedText>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
});
