// routes/challenges.js
const express = require('express');
const router = express.Router();
const Challenge = require('../models/Challenge');
const User = require('../models/User');
const auth = require('../middleware/auth');

// Get all active challenges
router.get('/', auth, async (req, res) => {
  try {
    const challenges = await Challenge.find({ isActive: true });
    res.json(challenges);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Complete a challenge
router.post('/complete', auth, async (req, res) => {
  try {
    const { challengeId, evidence, location } = req.body;
    const challenge = await Challenge.findById(challengeId);
    
    if (!challenge) {
      return res.status(404).json({ message: 'Challenge not found' });
    }

    const user = await User.findById(req.user.id);
    
    // Check if already completed
    const alreadyCompleted = user.completedChallenges.some(
      c => c.challengeId.toString() === challengeId
    );
    
    if (alreadyCompleted) {
      return res.status(400).json({ message: 'Challenge already completed' });
    }

    // Add to completed challenges
    user.completedChallenges.push({
      challengeId,
      pointsEarned: challenge.points,
      evidence
    });

    // Update eco points
    user.ecoPoints += challenge.points;

    // Check for level up
    const newLevel = Math.floor(user.ecoPoints / 1000) + 1;
    if (newLevel > user.level) {
      user.level = newLevel;
    }

    // Check for badges
    const newBadges = await checkForBadges(user);
    user.badges.push(...newBadges);

    await user.save();

    res.json({
      pointsEarned: challenge.points,
      newLevel: user.level,
      newBadges,
      totalPoints: user.ecoPoints
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

async function checkForBadges(user) {
  const badges = [];
  const completedCount = user.completedChallenges.length;
  
  // First challenge badge
  if (completedCount === 1) {
    badges.push({ badgeId: 'starter_badge' });
  }
  
  // Eco warrior badge
  if (completedCount >= 10) {
    badges.push({ badgeId: 'eco_warrior' });
  }
  
  // Water saver badge
  const waterChallenges = user.completedChallenges.filter(c => 
    c.challengeId.category === 'water'
  );
  if (waterChallenges.length >= 5) {
    badges.push({ badgeId: 'water_saver' });
  }
  
  return badges;
}

module.exports = router;
