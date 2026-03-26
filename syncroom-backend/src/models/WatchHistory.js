const mongoose = require('mongoose');

const watchHistorySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  mediaId: { type: String, required: true },
  mediaType: { type: String, enum: ['movie', 'tv'], required: true },
  title: { type: String, required: true },
  poster: { type: String },
  season: { type: Number },
  episode: { type: Number },
  episodeTitle: { type: String },
  progress: { type: Number, default: 0 },
  duration: { type: Number },
  watchedAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('WatchHistory', watchHistorySchema);
