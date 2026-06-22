const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    // Mengambil token yang dikirim frontend dari header 'Authorization'
    const token = req.header('Authorization')?.split(' ')[1];

    // Jika token kosong, langsung blokir akses
    if (!token) {
        return res.status(401).json({ success: false, message: "Akses ditolak, silakan login terlebih dahulu!" });
    }

    try {
        // Cek apakah tokennya asli atau palsu menggunakan kunci rahasia di .env
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        req.user = verified; // Simpan data user yang login ke request
        next(); // Lolos, silakan lanjut ke proses berikutnya
    } catch (error) {
        res.status(400).json({ success: false, message: "Sesi habis atau token tidak valid!" });
    }
};
