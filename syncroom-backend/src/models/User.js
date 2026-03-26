const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  email: { type: String, unique: true, sparse: true },
  password: { type: String },
  googleId: { type: String, unique: true, sparse: true },
  username: { type: String, required: true },
  avatar: { type: String, default: '' },
  favorites: [{ type: String }],
  settings: {
    language: { type: String, default: 'en' },
    subtitleLanguage: { type: String, default: 'en' },
    autoPlay: { type: Boolean, default: true },
    defaultQuality: { type: String, default: 'auto' }
  }
}, { timestamps: true });

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password') || !this.password) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = async function(candidatePassword) {
  if (!this.password) return false;
  return bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.toJSON = function() {
  return {
    id: this._id,
    email: this.email,
    username: this.username,
    avatar: this.avatar,
    favorites: this.favorites,
    settings: this.settings
  };
};

module.exports = mongoose.model('User', userSchema);
