const express = require('express');
const router = express.Router();
const roomController = require('../controllers/roomController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/create', authMiddleware, roomController.createRoom);
router.get('/:roomId', authMiddleware, roomController.getRoom);
router.post('/join', roomController.joinRoom);
router.delete('/:roomId', authMiddleware, roomController.deleteRoom);
router.patch('/:roomId/settings', authMiddleware, roomController.updateSettings);
router.get('/:roomId/participants', authMiddleware, roomController.getParticipants);
router.post('/:roomId/kick/:userId', authMiddleware, roomController.kickParticipant);

module.exports = router;
