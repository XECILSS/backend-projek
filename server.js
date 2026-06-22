const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const apiRoutes = require('./src/routes/api');

// Load konfigurasi dari file .env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware agar backend bisa menerima data format JSON dan menangani CORS
app.use(cors());
app.use(express.json());

// Menghubungkan jalur URL utama ke file routes kita
app.use('/api', apiRoutes);

// Endpoint tes sederhana untuk memastikan server nyala
app.get('/', (req, res) => {
    res.send("Server Backend Kas Organisasi Berhasil Berjalan! Selamat bekerja!");
});

// Menyalakan server agar mendengarkan request
app.listen(PORT, () => {
    console.log(`===============================================`);
    console.log(` Server berjalan dengan aman di port ${PORT}`);
    console.log(`===============================================`);
});
