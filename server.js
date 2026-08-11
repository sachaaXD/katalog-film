const express = require('express'); // pakai Express untuk buat server backend
const cors = require('cors'); // pakai CORS supaya aplikasi frontend bisa akses server ini
const movies = require('./data/movies.json'); // ambil data film dari file lokal

const app = express(); // buat instance server Express
app.use(cors()); // izinkan request dari aplikasi lain
app.use(express.json()); // biar server bisa baca request body tipe JSON

// Endpoint /movies: mengembalikan semua data film
app.get('/movies', (req, res) => {
  res.json(movies); // kirim data film dalam bentuk JSON
});

// Endpoint /movies/:id: mengembalikan data film berdasarkan id
app.get('/movies/:id', (req, res) => {
  const id = Number(req.params.id); // ambil id dari URL dan ubah jadi angka
  const movie = movies.find((item) => item.id === id); // cari film yang cocok
  if (!movie) {
    return res.status(404).json({ message: 'Film tidak ditemukan' });
  }
  res.json(movie); // kirim film yang ditemukan
});

const port = 4000; // port tempat server berjalan
app.listen(port, () => {
  console.log(`API server jalan di http://localhost:${port}`); // tampilkan alamat server
});
