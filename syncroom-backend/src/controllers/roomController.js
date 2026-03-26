const Room = require('../models/Room');
const { generateRoomCode } = require('../utils/generateCode');

exports.createRoom = async (req, res) => {
  try {
    const { name, description, maxParticipants, isPrivate, password } = req.body;
    
    const roomCode = generateRoomCode();
    const room = new Room({
      code: roomCode,
      name,
      description,
      host: req.userId,
      maxParticipants: maxParticipants || 10,
      isPrivate: isPrivate || false,
      password,
      participants: [{ user: req.userId, isHost: true }]
    });

    await room.save();
    res.json({ room: room.toJSON() });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getRoom = async (req, res) => {
  try {
    const room = await Room.findOne({ code: req.params.roomId })
      .populate('participants.user', 'username avatar');
    
    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }

    res.json({ room: room.toJSON() });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.joinRoom = async (req, res) => {
  try {
    const { code, password, guestName } = req.body;
    
    const room = await Room.findOne({ code });
    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }

    if (room.password && room.password !== password) {
      return res.status(403).json({ error: 'Invalid password' });
    }

    if (room.participants.length >= room.maxParticipants) {
      return res.status(403).json({ error: 'Room is full' });
    }

    res.json({ room: room.toJSON() });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteRoom = async (req, res) => {
  try {
    const room = await Room.findOne({ code: req.params.roomId });
    if (!room || room.host.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    await Room.deleteOne({ code: req.params.roomId });
    res.json({ message: 'Room deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateSettings = async (req, res) => {
  try {
    const room = await Room.findOne({ code: req.params.roomId });
    if (!room || room.host.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    Object.assign(room, req.body);
    await room.save();
    res.json({ room: room.toJSON() });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getParticipants = async (req, res) => {
  try {
    const room = await Room.findOne({ code: req.params.roomId })
      .populate('participants.user', 'username avatar');
    
    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }

    res.json({ participants: room.participants });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.kickParticipant = async (req, res) => {
  try {
    const room = await Room.findOne({ code: req.params.roomId });
    if (!room || room.host.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    room.participants = room.participants.filter(
      p => p.user.toString() !== req.params.userId
    );
    await room.save();
    res.json({ message: 'Participant removed' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
