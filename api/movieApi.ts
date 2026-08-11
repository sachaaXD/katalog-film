import axios from "axios";
import { Platform } from "react-native";
import Constants from "expo-constants";
import { movies as localMovies } from "@/data/movies";

// Tipe Movie menjelaskan data film yang kita pakai.
// Ini membuat kode lebih aman dan mudah dipahami.
export interface Movie {
  id: number; // angka unik untuk setiap film
  title: string; // judul film
  image: string | number; // alamat foto atau file gambar lokal
  description: string; // deskripsi singkat tentang film
}

// Saat dibuka lewat Expo Go, gunakan host yang sama dengan bundler Expo
// agar ponsel dapat mengakses API di laptop melalui Wi-Fi.
const expoHost = Constants.expoConfig?.hostUri?.split(":")[0];
const BASE_URL = expoHost
  ? `http://${expoHost}:4000`
  : Platform.OS === "android"
    ? "http://10.0.2.2:4000"
    : "http://localhost:4000";

const MOVIES_URL = `${BASE_URL}/movies`;
const REQUEST_TIMEOUT = 1500;

// Ambil daftar film dari API lokal sendiri.
// Kalau server tidak jalan, pakai data lokal sebagai cadangan.
export async function fetchMovies(): Promise<Movie[]> {
  try {
    const response = await axios.get<Movie[]>(MOVIES_URL, {
      timeout: REQUEST_TIMEOUT,
    });
    if (Array.isArray(response.data)) {
      return response.data;
    }
    return localMovies;
  } catch (_error) {
    return localMovies;
  }
}

// Ambil detail film berdasarkan id dari API lokal.
// Jika server mati, cari di data lokal.
export async function fetchMovieById(id: number): Promise<Movie | undefined> {
  try {
    const response = await axios.get<Movie>(`${MOVIES_URL}/${id}`, {
      timeout: REQUEST_TIMEOUT,
    });
    return response.data;
  } catch (_error) {
    return localMovies.find((movie) => movie.id === id);
  }
}
