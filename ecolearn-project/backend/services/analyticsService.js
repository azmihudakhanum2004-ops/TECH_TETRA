// services/analyticsService.js
const User = require('../models/User');
const Challenge = require('../models/Challenge');

class AnalyticsService {
  async generateSchoolReport(schoolId, period = 'month') {
    const startDate = this.getStartDate(period);
    
    const report = await User.aggregate([
      {
        $match: {
          school: mongoose.Types.ObjectId(schoolId),
          createdAt: { $gte: startDate }
        }
      },
      {
        $lookup: {
          from: 'challenges',
          localField: 'completedChallenges.challengeId',
          foreignField: '_id',
          as: 'challengeDetails'
        }
      },
      {
        $group: {
          _id: '$school',
          totalParticipants: { $sum: 1 },
          activeParticipants: {
            $sum: {
              $cond: [{ $gte: ['$ecoPoints', 50] }, 1, 0]
            }
          },
          totalEcoPoints: { $sum: '$ecoPoints' },
          challengesCompleted: { $sum: { $size: '$completedChallenges' } },
          co2Reduced: {
            $sum: {
              $reduce: {
                input: '$challengeDetails',
                initialValue: 0,
                in: { $add: ['$$value', '$$this.impactMetrics.co2Reduced'] }
              }
            }
          },
          waterSaved: {
            $sum: {
              $reduce: {
                input: '$challengeDetails',
                initialValue: 0,
                in: { $add: ['$$value', '$$this.impactMetrics.waterSaved'] }
              }
            }
          }
        }
      }
    ]);

    return report[0] || {};
  }

  async getTrendingChallenges() {
    return Challenge.aggregate([
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: 'completedChallenges.challengeId',
          as: 'completions'
        }
      },
      {
        $project: {
          title: 1,
          category: 1,
          completionCount: { $size: '$completions' },
          successRate: {
            $cond: [
              { $gt: ['$completions', 0] },
              { $divide: [{ $size: '$completions' }, 100] },
              0
            ]
          }
        }
      },
      { $sort: { completionCount: -1 } },
      { $limit: 10 }
    ]);
  }

  async calculateEnvironmentalImpact() {
    const impact = await User.aggregate([
      {
        $lookup: {
          from: 'challenges',
          localField: 'completedChallenges.challengeId',
          foreignField: '_id',
          as: 'challengeDetails'
        }
      },
      {
        $group: {
          _id: null,
          totalCO2Reduced: {
            $sum: {
              $reduce: {
                input: '$challengeDetails',
                initialValue: 0,
                in: { $add: ['$$value', '$$this.impactMetrics.co2Reduced'] }
              }
            }
          },
          totalWaterSaved: {
            $sum: {
              $reduce: {
                input: '$challengeDetails',
                initialValue: 0,
                in: { $add: ['$$value', '$$this.impactMetrics.waterSaved'] }
              }
            }
          },
          totalWasteReduced: {
            $sum: {
              $reduce: {
                input: '$challengeDetails',
                initialValue: 0,
                in: { $add: ['$$value', '$$this.impactMetrics.wasteReduced'] }
              }
            }
          }
        }
      }
    ]);

    return impact[0] || {};
  }

  getStartDate(period) {
    const now = new Date();
    switch (period) {
      case 'week':
        return new Date(now.setDate(now.getDate() - 7));
      case 'month':
        return new Date(now.setMonth(now.getMonth() - 1));
      case 'year':
        return new Date(now.setFullYear(now.getFullYear() - 1));
      default:
        return new Date(0);
    }
  }
}

module.exports = new AnalyticsService();
