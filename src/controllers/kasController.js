const kasService = require('../services/kasService');

class KasController {
    // Menangani request login dari client
    async login(req, res) {
        try {
            const { username, password } = req.body;
            const result = await kasService.loginBendahara(username, password);
            res.status(200).json({ success: true, message: "Login Berhasil, Selamat Datang!", data: result });
        } catch (error) {
            res.status(400).json({ success: false, message: error.message });
        }
    }

    // Menangani request untuk mengambil data laporan kas
    async getLaporan(req, res) {
        try {
            const laporan = await kasService.hitungLaporanKas();
            res.status(200).json({ success: true, data: laporan });
        } catch (error) {
            res.status(500).json({ success: false, message: "Gagal mengambil laporan kas" });
        }
    }

    // Menangani request input transaksi kas baru
    async tambahKas(req, res) {
        try {
            const transaksiBaru = await kasService.catatKasBaru(req.body);
            res.status(201).json({ success: true, message: "Transaksi kas berhasil disimpan!", data: transaksiBaru });
        } catch (error) {
            res.status(400).json({ success: false, message: error.message });
        }
    }
}

module.exports = new KasController();
