// models/Challenge.js
const mongoose = require('mongoose');

const challengeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { 
    type: String, 
    enum: ['waste', 'water', 'energy', 'biodiversity', 'community'],
    required: true 
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    default: 'medium'
  },
  points: { type: Number, required: true },
  duration: { type: Number }, // in days
  locationBased: { type: Boolean, default: false },
  coordinates: {
    lat: Number,
    lng: Number
  },
  verificationType: {
    type: String,
    enum: ['photo', 'location', 'quiz', 'manual'],
    default: 'photo'
  },
  resources: [{
    title: String,
    url: String,
    type: String
  }],
  impactMetrics: {
    co2Reduced: Number, // kg
    waterSaved: Number, // liters
    wasteReduced: Number // kg
  },
  isActive: { type: Boolean, default: true }
}, {
  timestamps: true
});

module.exports = mongoose.model('Challenge', challengeSchema);
