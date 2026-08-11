// Import komponen React Native dan navigasi.
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  SafeAreaView,
} from "react-native";
import { useEffect, useState } from "react";
import { useLocalSearchParams, Link } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

// Ambil fungsi API detail film dari API lokal kita.
import { fetchMovieById, type Movie } from "@/api/movieApi";

// Halaman detail film yang muncul saat judul film diketuk.
export default function MovieDetailScreen() {
  // Ambil parameter id dari URL.
  const { id } = useLocalSearchParams<{ id: string }>();
  const [movie, setMovie] = useState<Movie | null>(null); // simpan film yang dipilih
  const [loading, setLoading] = useState(true); // status loading detail film

  useEffect(() => {
    async function loadMovie() {
      if (!id) {
        setLoading(false);
        return;
      }

      const fetchedMovie = await fetchMovieById(Number(id));
      setMovie(fetchedMovie ?? null);
      setLoading(false);
    }

    loadMovie();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="small" color="#F5C451" />
        <Text style={styles.loadingText}>Memuat detail film...</Text>
      </View>
    );
  }

  if (!movie) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Film tidak ditemukan</Text>
        <Link href="/" asChild>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>← Kembali</Text>
          </TouchableOpacity>
        </Link>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Tombol kembali ke halaman utama */}
      <Link href="/" asChild>
        <TouchableOpacity style={styles.backButton}>
          <Ionicons name="arrow-back" size={18} color="#FFFFFF" />
          <Text style={styles.backButtonText}>Kembali</Text>
        </TouchableOpacity>
      </Link>

      {/* Gambar poster film */}
      <Image
        source={
          typeof movie.image === "string" ? { uri: movie.image } : movie.image
        }
        style={styles.movieImage}
      />

      {/* Judul film */}
      <Text style={styles.kicker}>MOVIE DETAILS</Text>
      <Text style={styles.title}>{movie.title}</Text>
      {/* Deskripsi film */}
      <Text style={styles.description}>{movie.description}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111111",
  },
  safeArea: {
    flex: 1,
    backgroundColor: "#111111",
  },
  content: {
    padding: 22,
    paddingBottom: 42,
  },

  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#111111",
  },

  loadingText: {
    marginTop: 15,
    fontSize: 16,
    color: "#A5A5A5",
  },

  backButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 10,
    marginBottom: 16,
  },

  backButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },

  movieImage: {
    width: "100%",
    height: 390,
    borderRadius: 18,
    marginBottom: 26,
    backgroundColor: "#252525",
  },

  kicker: {
    color: "#F5C451",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 2,
    marginBottom: 9,
  },
  title: {
    fontSize: 32,
    lineHeight: 38,
    fontWeight: "800",
    marginBottom: 18,
    color: "#FFFFFF",
  },

  description: {
    color: "#B9B9B9",
    fontSize: 16,
    lineHeight: 26,
  },

  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginTop: 20,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
