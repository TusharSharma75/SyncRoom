const mongoose = require('mongoose');

const participantSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  guestName: { type: String },
  isHost: { type: Boolean, default: false },
  isMuted: { type: Boolean, default: false },
  isVideoOff: { type: Boolean, default: false },
  joinedAt: { type: Date, default: Date.now }
});

const roomSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  description: { type: String },
  host: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  maxParticipants: { type: Number, default: 10 },
  isPrivate: { type: Boolean, default: false },
  password: { type: String },
  isLocked: { type: Boolean, default: false },
  hasWaitingRoom: { type: Boolean, default: false },
  hostOnlyControls: { type: Boolean, default: false },
  participants: [participantSchema],
  currentMedia: {
    type: { type: String, enum: ['movie', 'tv', 'local', 'youtube', 'screenshare'] },
    source: { type: String },
    currentTime: { type: Number, default: 0 },
    isPlaying: { type: Boolean, default: false },
    playbackSpeed: { type: Number, default: 1 }
  },
  expiresAt: { type: Date, default: () => new Date(Date.now() + 24 * 60 * 60 * 1000) }
}, { timestamps: true });

roomSchema.methods.toJSON = function() {
  return {
    code: this.code,
    name: this.name,
    description: this.description,
    host: this.host,
    maxParticipants: this.maxParticipants,
    isPrivate: this.isPrivate,
    isLocked: this.isLocked,
    participants: this.participants,
    currentMedia: this.currentMedia,
    createdAt: this.createdAt
  };
};

module.exports = mongoose.model('Room', roomSchema);
