const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  metrics: {
    users: {
      total: {
        type: Number,
        default: 0
      },
      active: {
        type: Number,
        default: 0
      },
      new: {
        type: Number,
        default: 0
      },
      byRole: {
        alumni: {
          type: Number,
          default: 0
        },
        student: {
          type: Number,
          default: 0
        },
        faculty: {
          type: Number,
          default: 0
        },
        admin: {
          type: Number,
          default: 0
        }
      }
    },
    mentorship: {
      totalRequests: {
        type: Number,
        default: 0
      },
      activeMentorships: {
        type: Number,
        default: 0
      },
      completedSessions: {
        type: Number,
        default: 0
      },
      averageRating: {
        type: Number,
        default: 0
      },
      byField: {
        technology: {
          type: Number,
          default: 0
        },
        productManagement: {
          type: Number,
          default: 0
        },
        dataScience: {
          type: Number,
          default: 0
        },
        finance: {
          type: Number,
          default: 0
        },
        marketing: {
          type: Number,
          default: 0
        },
        design: {
          type: Number,
          default: 0
        }
      }
    },
    events: {
      totalEvents: {
        type: Number,
        default: 0
      },
      upcomingEvents: {
        type: Number,
        default: 0
      },
      totalRegistrations: {
        type: Number,
        default: 0
      },
      averageAttendance: {
        type: Number,
        default: 0
      },
      byType: {
        networking: {
          type: Number,
          default: 0
        },
        workshop: {
          type: Number,
          default: 0
        },
        panel: {
          type: Number,
          default: 0
        },
        sports: {
          type: Number,
          default: 0
        },
        competition: {
          type: Number,
          default: 0
        },
        reunion: {
          type: Number,
          default: 0
        }
      }
    },
    jobs: {
      totalPostings: {
        type: Number,
        default: 0
      },
      activePostings: {
        type: Number,
        default: 0
      },
      totalApplications: {
        type: Number,
        default: 0
      },
      averageApplicationsPerJob: {
        type: Number,
        default: 0
      },
      byType: {
        fullTime: {
          type: Number,
          default: 0
        },
        partTime: {
          type: Number,
          default: 0
        },
        contract: {
          type: Number,
          default: 0
        },
        internship: {
          type: Number,
          default: 0
        }
      }
    },
    engagement: {
      dailyActiveUsers: {
        type: Number,
        default: 0
      },
      weeklyActiveUsers: {
        type: Number,
        default: 0
      },
      monthlyActiveUsers: {
        type: Number,
        default: 0
      },
      averageSessionDuration: {
        type: Number,
        default: 0
      },
      pageViews: {
        type: Number,
        default: 0
      },
      uniqueVisitors: {
        type: Number,
        default: 0
      }
    },
    geographic: {
      byCountry: {
        type: Map,
        of: Number
      },
      byState: {
        type: Map,
        of: Number
      },
      byCity: {
        type: Map,
        of: Number
      }
    }
  },
  aiInsights: [{
    title: {
      type: String,
      required: true
    },
    insight: {
      type: String,
      required: true
    },
    confidence: {
      type: Number,
      min: 0,
      max: 100,
      required: true
    },
    type: {
      type: String,
      enum: ['recommendation', 'insight', 'opportunity', 'warning'],
      required: true
    },
    category: {
      type: String,
      enum: ['mentorship', 'events', 'jobs', 'engagement', 'growth'],
      required: true
    },
    generatedAt: {
      type: Date,
      default: Date.now
    }
  }],
  trends: {
    userGrowth: {
      type: Number,
      default: 0
    },
    engagementGrowth: {
      type: Number,
      default: 0
    },
    mentorshipGrowth: {
      type: Number,
      default: 0
    },
    eventGrowth: {
      type: Number,
      default: 0
    },
    jobGrowth: {
      type: Number,
      default: 0
    }
  },
  period: {
    type: String,
    enum: ['daily', 'weekly', 'monthly', 'yearly'],
    default: 'daily'
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Index for better query performance
analyticsSchema.index({ date: -1 });
analyticsSchema.index({ period: 1, date: -1 });
analyticsSchema.index({ createdAt: -1 });

// Virtual for engagement rate
analyticsSchema.virtual('engagementRate').get(function() {
  if (this.metrics.users.total === 0) return 0;
  return Math.round((this.metrics.engagement.dailyActiveUsers / this.metrics.users.total) * 100);
});

// Virtual for mentorship success rate
analyticsSchema.virtual('mentorshipSuccessRate').get(function() {
  if (this.metrics.mentorship.totalRequests === 0) return 0;
  return Math.round((this.metrics.mentorship.completedSessions / this.metrics.mentorship.totalRequests) * 100);
});

// Virtual for event attendance rate
analyticsSchema.virtual('eventAttendanceRate').get(function() {
  if (this.metrics.events.totalRegistrations === 0) return 0;
  return Math.round((this.metrics.events.averageAttendance / this.metrics.events.totalRegistrations) * 100);
});

// Ensure virtual fields are serialized
analyticsSchema.set('toJSON', { virtuals: true });
analyticsSchema.set('toObject', { virtuals: true });

// Static method to get latest analytics
analyticsSchema.statics.getLatest = function(period = 'daily') {
  return this.findOne({ period, isActive: true }).sort({ date: -1 });
};

// Static method to get analytics for date range
analyticsSchema.statics.getDateRange = function(startDate, endDate, period = 'daily') {
  return this.find({
    date: { $gte: startDate, $lte: endDate },
    period,
    isActive: true
  }).sort({ date: 1 });
};

module.exports = mongoose.model('Analytics', analyticsSchema);
