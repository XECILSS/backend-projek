const express = require('express');
const router = express.Router();
const kasController = require('../controllers/kasController');
const auth = require('../middlewares/authMiddleware');

// Endpoint Publik (Bisa diakses langsung untuk login)
router.post('/login', kasController.login);

// Endpoint Privat (Wajib pakai token JWT hasil login agar aman)
router.get('/kas', auth, kasController.getLaporan);
router.post('/kas', auth, kasController.tambahKas);

module.exports = router;
