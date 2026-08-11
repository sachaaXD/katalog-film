// Import komponen dasar React Native untuk membuat tampilan.
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  RefreshControl,
  SafeAreaView,
} from "react-native";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

// Ambil fungsi API dan tipe Movie dari file API kita sendiri.
import { fetchMovies, type Movie } from "@/api/movieApi";

// Halaman utama yang menampilkan daftar film.
export default function HomeScreen() {
  const router = useRouter(); // pakai router untuk pindah ke halaman detail
  const [movies, setMovies] = useState<Movie[]>([]); // simpan daftar film
  const [loading, setLoading] = useState(true); // status loading pertama
  const [refreshing, setRefreshing] = useState(false); // status saat refresh

  // Fungsi untuk memanggil API dan menyimpan hasilnya.
  const loadMovies = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true); // saat refresh pull-to-refresh
    } else {
      setLoading(true); // saat pertama kali masuk halaman
    }

    try {
      const data = await fetchMovies();
      setMovies(data);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadMovies();
  }, [loadMovies]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={() => loadMovies(true)} />
      }
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>MOVIE LIBRARY</Text>
            <Text style={styles.title}>Temukan film{`\n`}favoritmu.</Text>
          </View>
          <View style={styles.headerIcon}>
            <Ionicons name="film-outline" size={22} color="#F5C451" />
          </View>
        </View>

        <View style={styles.introRow}>
          <Text style={styles.sectionTitle}>Koleksi pilihan</Text>
          <Text style={styles.count}>{movies.length} film</Text>
        </View>

        {loading ? (
          <View style={styles.loaderContainer}>
            <ActivityIndicator size="small" color="#F5C451" />
            <Text style={styles.loadingText}>Menyiapkan koleksi...</Text>
          </View>
        ) : (
          <View style={styles.moviesGrid}>
            {movies.map((movie) => (
              <TouchableOpacity
                key={movie.id}
                style={styles.movieCard}
                activeOpacity={0.86}
                onPress={() => router.push({ pathname: "/detail/[id]", params: { id: movie.id.toString() } })}
              >
                <View>
                  <Image source={typeof movie.image === "string" ? { uri: movie.image } : movie.image} style={styles.movieImage} />
                  <View style={styles.cardBadge}><Ionicons name="play" size={10} color="#151515" /></View>
                </View>
                <View style={styles.cardInfo}>
                  <Text style={styles.movieTitle} numberOfLines={2}>{movie.title}</Text>
                  <Text style={styles.movieMeta}>FEATURED</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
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
    paddingBottom: 36,
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  eyebrow: {
    color: "#F5C451",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 2,
    marginBottom: 10,
  },
  headerIcon: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#242424",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 34,
    lineHeight: 39,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: -0.5,
  },
  introRow: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "700",
  },
  count: {
    color: "#8F8F8F",
    fontSize: 13,
  },
  loaderContainer: {
    minHeight: 300,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: "#A5A5A5",
  },
  moviesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  movieCard: {
    width: "48.2%",
    marginBottom: 18,
    borderRadius: 14,
    overflow: "hidden",
    backgroundColor: "#1D1D1D",
  },
  movieImage: {
    width: "100%",
    height: 225,
    backgroundColor: "#2B2B2B",
  },
  cardBadge: {
    position: "absolute",
    right: 10,
    bottom: 10,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#F5C451",
    alignItems: "center",
    justifyContent: "center",
  },
  cardInfo: {
    padding: 12,
    minHeight: 70,
  },
  movieTitle: {
    fontSize: 15,
    lineHeight: 19,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  movieMeta: {
    marginTop: 7,
    color: "#8F8F8F",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.2,
  },
});

