const db = require('../config/db');

class KasRepository {
    // Mencari akun bendahara di MySQL untuk proses login
    async findUserByUsername(username) {
        const [rows] = await db.query("SELECT * FROM users WHERE username = ?", [username]);
        return rows[0];
    }

    // Mengambil semua riwayat kas dari tabel MySQL
    async findAllTransactions() {
        const [rows] = await db.query("SELECT * FROM kas ORDER BY id DESC");
        return rows;
    }

    // Menyimpan data transaksi baru ke tabel MySQL
    async createTransaction(data) {
        const { tipe, jumlah, keterangan } = data;
        const tanggal = new Date().toISOString().split('T')[0]; // Format: YYYY-MM-DD
        
        const [result] = await db.query(
            "INSERT INTO kas (tipe, jumlah, keterangan, tanggal) VALUES (?, ?, ?, ?)",
            [tipe, jumlah, keterangan, tanggal]
        );
        
        return { id: result.insertId, tipe, jumlah, keterangan, tanggal };
    }
}

module.exports = new KasRepository();
