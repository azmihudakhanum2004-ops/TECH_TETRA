// models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  school: { type: mongoose.Schema.Types.ObjectId, ref: 'School', required: true },
  grade: { type: String },
  ecoPoints: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
  badges: [{
    badgeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Badge' },
    earnedAt: { type: Date, default: Date.now }
  }],
  completedChallenges: [{
    challengeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Challenge' },
    completedAt: { type: Date, default: Date.now },
    pointsEarned: Number,
    evidence: String // URL to uploaded image/video
  }],
  completedLessons: [{
    lessonId: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' },
    completedAt: { type: Date, default: Date.now },
    score: Number
  }],
  role: { type: String, enum: ['student', 'teacher', 'admin'], default: 'student' }
}, {
  timestamps: true
});

module.exports = mongoose.model('User', userSchema);
