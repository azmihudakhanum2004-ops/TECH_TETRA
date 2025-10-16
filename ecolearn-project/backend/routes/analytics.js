// routes/analytics.js
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Challenge = require('../models/Challenge');
const auth = require('../middleware/auth');

// Get user analytics
router.get('/user', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .populate('completedChallenges.challengeId')
      .populate('badges.badgeId');

    const analytics = {
      totalPoints: user.ecoPoints,
      level: user.level,
      badgesCount: user.badges.length,
      challengesCompleted: user.completedChallenges.length,
      lessonsCompleted: user.completedLessons.length,
      impact: calculateUserImpact(user.completedChallenges),
      progress: calculateProgress(user),
      rank: await getUserRank(user.id)
    };

    res.json(analytics);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get school analytics
router.get('/school/:schoolId', auth, async (req, res) => {
  try {
    const schoolId = req.params.schoolId;
    
    const schoolStats = await User.aggregate([
      { $match: { school: mongoose.Types.ObjectId(schoolId) } },
      {
        $group: {
          _id: null,
          totalStudents: { $sum: 1 },
          totalPoints: { $sum: '$ecoPoints' },
          avgPoints: { $avg: '$ecoPoints' },
          totalChallenges: { $sum: { $size: '$completedChallenges' } },
          activeUsers: {
            $sum: {
              $cond: [
                { $gte: ['$ecoPoints', 100] },
                1, 0
              ]
            }
          }
        }
      }
    ]);

    const impactStats = await calculateSchoolImpact(schoolId);

    res.json({
      ...schoolStats[0],
      impact: impactStats
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

function calculateUserImpact(completedChallenges) {
  return completedChallenges.reduce((impact, item) => {
    if (item.challengeId && item.challengeId.impactMetrics) {
      impact.co2Reduced += item.challengeId.impactMetrics.co2Reduced || 0;
      impact.waterSaved += item.challengeId.impactMetrics.waterSaved || 0;
      impact.wasteReduced += item.challengeId.impactMetrics.wasteReduced || 0;
    }
    return impact;
  }, { co2Reduced: 0, waterSaved: 0, wasteReduced: 0 });
}

async function getUserRank(userId) {
  const users = await User.find().sort({ ecoPoints: -1 });
  const rank = users.findIndex(user => user._id.toString() === userId) + 1;
  return rank;
}

module.exports = router;
