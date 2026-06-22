const kasRepository = require('../repositories/kasRepository');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

class KasService {
    // Logika memeriksa password & mencetak token JWT
    async loginBendahara(username, password) {
        const user = await kasRepository.findUserByUsername(username);
        if (!user) throw new Error("Username tidak ditemukan!");

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) throw new Error("Password salah!");

        const token = jwt.sign(
            { id: user.id, username: user.username }, 
            process.env.JWT_SECRET, 
            { expiresIn: '1d' }
        );
        return { token, user: { id: user.id, username: user.username } };
    }

    // Logika kalkulasi total masuk, keluar, dan sisa saldo otomatis
    async hitungLaporanKas() {
        const transaksi = await kasRepository.findAllTransactions();
        let totalMasuk = 0;
        let totalKeluar = 0;

        transaksi.forEach(t => {
            const jumlah = Number(t.jumlah);
            if (t.tipe === 'masuk') totalMasuk += jumlah;
            if (t.tipe === 'keluar') totalKeluar += jumlah;
        });

        return {
            ringkasan: {
                totalMasuk,
                totalKeluar,
                saldoAkhir: totalMasuk - totalKeluar
            },
            transaksi
        };
    }

    // Logika validasi data sebelum dikirim ke repository
    async catatKasBaru(data) {
        if (!data.tipe || !data.jumlah || !data.keterangan) {
            throw new Error("Tipe, jumlah, dan keterangan wajib diisi!");
        }
        if (Number(data.jumlah) <= 0) {
            throw new Error("Jumlah kas harus lebih besar dari Rp 0!");
        }
        if (data.tipe !== 'masuk' && data.tipe !== 'keluar') {
            throw new Error("Tipe transaksi tidak valid!");
        }
        return await kasRepository.createTransaction(data);
    }
}

module.exports = new KasService();
