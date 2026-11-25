const express = require('express');
const router = express.Router();

const komikController = require('../controller/komikController');
const authMiddleware = require('../middleware/authMiddleware');
const userController = require('../controller/userController');


router.post('/register', userController.register);
router.post('/login', userController.login);

router.get('/komik', komikController.getAllKomik);
router.get('/komik/:id', komikController.getKomikById);

// Protected routes
router.post('/komik', authMiddleware, komikController.createKomik);
router.put('/komik/:id', authMiddleware, komikController.updateKomik);
router.delete('/komik/:id', authMiddleware, komikController.deleteKomik);

module.exports = router;