const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/profile', authMiddleware, userController.getProfile);
router.patch('/profile', authMiddleware, userController.updateProfile);
router.get('/watch-history', authMiddleware, userController.getWatchHistory);
router.post('/favorites/:movieId', authMiddleware, userController.addFavorite);
router.delete('/favorites/:movieId', authMiddleware, userController.removeFavorite);

module.exports = router;
