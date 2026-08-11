// Import komponen dasar dari React Native
import { View, Text, StyleSheet } from "react-native";

// Ini adalah komponen layar Explore.
// Komponen ini akan ditampilkan saat pengguna membuka tab Explore.
export default function ExploreScreen() {
  return (
    // View adalah kotak dasar untuk menata tampilan.
    // Kita beri style container agar semua isi berada di tengah layar.
    <View style={styles.container}>
      {/* Judul halaman */}
      <Text style={styles.title}>
        Tentang Aplikasi
      </Text>

      {/* Paragraf pertama menjelaskan teknologi yang dipakai */}
      <Text style={styles.text}>
        Aplikasi katalog film menggunakan
        Expo React Native.
      </Text>

      {/* Paragraf kedua menjelaskan fitur tampilan */}
      <Text style={styles.text}>
        Menggunakan ScrollView dan Refresh.
      </Text>
    </View>
  );
}

// StyleSheet digunakan untuk membuat gaya tampilan mirip CSS.
// Ini memudahkan pengaturan layout dan teks.
const styles = StyleSheet.create({
  container: {
    flex: 1, // artinya View ini mengambil seluruh tinggi layar
    justifyContent: "center", // isi diatur secara vertikal di tengah
    alignItems: "center", // isi diatur secara horizontal di tengah
    padding: 20, // beri ruang di dalam kotak agar tidak nempel ke tepi
  },

  title: {
    fontSize: 28, // ukuran huruf besar untuk judul
    fontWeight: "bold", // huruf tebal
    marginBottom: 20, // jarak di bawah judul sebelum teks berikutnya
  },

  text: {
    fontSize: 16, // ukuran huruf normal untuk paragraf
    textAlign: "center", // teks dirata-tengah
    marginBottom: 10, // jarak di bawah setiap paragraf
  },
});
