const express = require('express');
const Analytics = require('../models/Analytics');
const User = require('../models/User');
const Mentorship = require('../models/Mentorship');
const Event = require('../models/Event');
const Job = require('../models/Job');
const { auth, authorize } = require('../middleware/auth');
const axios = require('axios');

const router = express.Router();

// @route   GET /api/analytics/overview
// @desc    Get analytics overview
// @access  Private/Admin
router.get('/overview', auth, authorize('admin'), async (req, res) => {
  try {
    const { period = 'daily' } = req.query;

    // Get latest analytics
    let analytics = await Analytics.getLatest(period);

    // If no analytics found, generate basic stats
    if (!analytics) {
      analytics = await generateBasicAnalytics(period);
    }

    res.json({
      success: true,
      data: analytics
    });
  } catch (error) {
    console.error('Get analytics overview error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/analytics/trends
// @desc    Get analytics trends over time
// @access  Private/Admin
router.get('/trends', auth, authorize('admin'), async (req, res) => {
  try {
    const { 
      period = 'daily', 
      startDate, 
      endDate,
      metric = 'all'
    } = req.query;

    const start = startDate ? new Date(startDate) : new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const end = endDate ? new Date(endDate) : new Date();

    const analytics = await Analytics.getDateRange(start, end, period);

    // Filter by metric if specified
    let filteredData = analytics;
    if (metric !== 'all') {
      filteredData = analytics.map(record => ({
        date: record.date,
        [metric]: record.metrics[metric]
      }));
    }

    res.json({
      success: true,
      count: filteredData.length,
      data: filteredData
    });
  } catch (error) {
    console.error('Get analytics trends error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/analytics/users
// @desc    Get user analytics
// @access  Private/Admin
router.get('/users', auth, authorize('admin'), async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ isActive: true });
    const usersByRole = await User.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$role', count: { $sum: 1 } } }
    ]);

    const newUsersThisMonth = await User.countDocuments({
      isActive: true,
      createdAt: { $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1) }
    });

    const activeUsersThisWeek = await User.countDocuments({
      isActive: true,
      lastLogin: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
    });

    // User growth over time
    const userGrowth = await User.aggregate([
      {
        $match: { isActive: true }
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
      { $limit: 12 }
    ]);

    res.json({
      success: true,
      data: {
        totalUsers,
        usersByRole,
        newUsersThisMonth,
        activeUsersThisWeek,
        userGrowth
      }
    });
  } catch (error) {
    console.error('Get user analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/analytics/mentorship
// @desc    Get mentorship analytics
// @access  Private/Admin
router.get('/mentorship', auth, authorize('admin'), async (req, res) => {
  try {
    const totalMentorships = await Mentorship.countDocuments();
    const activeMentorships = await Mentorship.countDocuments({
      status: { $in: ['approved', 'in-progress'] }
    });
    const completedMentorships = await Mentorship.countDocuments({
      status: 'completed'
    });

    // Mentorship by status
    const mentorshipsByStatus = await Mentorship.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    // Average rating
    const allMentorships = await Mentorship.find({});
    const allRatings = allMentorships.flatMap(m => m.sessions.map(s => s.rating).filter(r => r));
    const averageRating = allRatings.length > 0 
      ? allRatings.reduce((sum, rating) => sum + rating, 0) / allRatings.length 
      : 0;

    // Total sessions
    const totalSessions = allMentorships.reduce((sum, m) => sum + m.sessions.length, 0);

    // Mentorship requests over time
    const mentorshipTrends = await Mentorship.aggregate([
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
      { $limit: 12 }
    ]);

    res.json({
      success: true,
      data: {
        totalMentorships,
        activeMentorships,
        completedMentorships,
        mentorshipsByStatus,
        averageRating: Math.round(averageRating * 10) / 10,
        totalSessions,
        mentorshipTrends
      }
    });
  } catch (error) {
    console.error('Get mentorship analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/analytics/events
// @desc    Get event analytics
// @access  Private/Admin
router.get('/events', auth, authorize('admin'), async (req, res) => {
  try {
    const totalEvents = await Event.countDocuments({ isActive: true });
    const upcomingEvents = await Event.countDocuments({
      isActive: true,
      status: 'published',
      date: { $gte: new Date() }
    });

    // Events by type
    const eventsByType = await Event.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$type', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    // Total registrations
    const totalRegistrations = await Event.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: null, total: { $sum: '$registered' } } }
    ]);

    // Average attendance
    const eventsWithAttendance = await Event.find({
      isActive: true,
      registered: { $gt: 0 }
    });
    const averageAttendance = eventsWithAttendance.length > 0
      ? eventsWithAttendance.reduce((sum, event) => sum + event.registered, 0) / eventsWithAttendance.length
      : 0;

    // Event trends
    const eventTrends = await Event.aggregate([
      { $match: { isActive: true } },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
      { $limit: 12 }
    ]);

    res.json({
      success: true,
      data: {
        totalEvents,
        upcomingEvents,
        eventsByType,
        totalRegistrations: totalRegistrations[0]?.total || 0,
        averageAttendance: Math.round(averageAttendance),
        eventTrends
      }
    });
  } catch (error) {
    console.error('Get event analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/analytics/jobs
// @desc    Get job analytics
// @access  Private/Admin
router.get('/jobs', auth, authorize('admin'), async (req, res) => {
  try {
    const totalJobs = await Job.countDocuments({ isActive: true });
    const activeJobs = await Job.countDocuments({ isActive: true, status: 'active' });

    // Jobs by type
    const jobsByType = await Job.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$type', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    // Jobs by experience level
    const jobsByExperience = await Job.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$experience', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    // Total applications
    const totalApplications = await Job.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: null, total: { $sum: '$stats.applications' } } }
    ]);

    // Top companies
    const topCompanies = await Job.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$company', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    // Job trends
    const jobTrends = await Job.aggregate([
      { $match: { isActive: true } },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
      { $limit: 12 }
    ]);

    res.json({
      success: true,
      data: {
        totalJobs,
        activeJobs,
        jobsByType,
        jobsByExperience,
        totalApplications: totalApplications[0]?.total || 0,
        topCompanies,
        jobTrends
      }
    });
  } catch (error) {
    console.error('Get job analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/analytics/ai-insights
// @desc    Get AI-powered insights
// @access  Private/Admin
router.get('/ai-insights', auth, authorize('admin'), async (req, res) => {
  try {
    // Get latest analytics
    const analytics = await Analytics.getLatest('daily');
    
    if (!analytics || !analytics.aiInsights || analytics.aiInsights.length === 0) {
      // Generate new AI insights
      const insights = await generateAIInsights();
      return res.json({
        success: true,
        data: insights
      });
    }

    res.json({
      success: true,
      data: analytics.aiInsights
    });
  } catch (error) {
    console.error('Get AI insights error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   POST /api/analytics/generate
// @desc    Generate new analytics data
// @access  Private/Admin
router.post('/generate', auth, authorize('admin'), async (req, res) => {
  try {
    const { period = 'daily' } = req.body;
    
    // Generate analytics data
    const analytics = await generateAnalyticsData(period);
    
    // Save to database
    const savedAnalytics = await Analytics.create(analytics);

    res.json({
      success: true,
      message: 'Analytics data generated successfully',
      data: savedAnalytics
    });
  } catch (error) {
    console.error('Generate analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Helper function to generate basic analytics
async function generateBasicAnalytics(period) {
  const totalUsers = await User.countDocuments({ isActive: true });
  const activeMentorships = await Mentorship.countDocuments({ status: { $in: ['approved', 'in-progress'] } });
  const totalEvents = await Event.countDocuments({ isActive: true });
  const totalJobs = await Job.countDocuments({ isActive: true });

  return {
    date: new Date(),
    period,
    metrics: {
      users: {
        total: totalUsers,
        active: Math.floor(totalUsers * 0.7), // Estimate 70% active
        new: Math.floor(totalUsers * 0.1), // Estimate 10% new this period
        byRole: {
          alumni: Math.floor(totalUsers * 0.6),
          student: Math.floor(totalUsers * 0.3),
          faculty: Math.floor(totalUsers * 0.08),
          admin: Math.floor(totalUsers * 0.02)
        }
      },
      mentorship: {
        totalRequests: await Mentorship.countDocuments(),
        activeMentorships,
        completedSessions: await Mentorship.countDocuments({ status: 'completed' }),
        averageRating: 4.5
      },
      events: {
        totalEvents,
        upcomingEvents: await Event.countDocuments({ date: { $gte: new Date() } }),
        totalRegistrations: 0,
        averageAttendance: 0
      },
      jobs: {
        totalPostings: totalJobs,
        activePostings: await Job.countDocuments({ status: 'active' }),
        totalApplications: 0,
        averageApplicationsPerJob: 0
      },
      engagement: {
        dailyActiveUsers: Math.floor(totalUsers * 0.2),
        weeklyActiveUsers: Math.floor(totalUsers * 0.5),
        monthlyActiveUsers: Math.floor(totalUsers * 0.8),
        averageSessionDuration: 15,
        pageViews: 0,
        uniqueVisitors: 0
      }
    },
    aiInsights: [],
    trends: {
      userGrowth: 0,
      engagementGrowth: 0,
      mentorshipGrowth: 0,
      eventGrowth: 0,
      jobGrowth: 0
    }
  };
}

// Helper function to generate AI insights
async function generateAIInsights() {
  try {
    // In a real implementation, this would call the AI service
    // For now, we'll generate mock insights
    const insights = [
      {
        title: 'Mentorship Demand Analysis',
        insight: 'Technology mentorship requests have increased by 25% this month. Consider recruiting more tech mentors.',
        confidence: 92,
        type: 'recommendation',
        category: 'mentorship',
        generatedAt: new Date()
      },
      {
        title: 'Engagement Pattern',
        insight: 'Users are most active on Tuesday and Wednesday evenings. Schedule events during these times for better attendance.',
        confidence: 87,
        type: 'insight',
        category: 'engagement',
        generatedAt: new Date()
      },
      {
        title: 'Geographic Expansion',
        insight: 'Strong interest from East Coast alumni. Consider organizing regional meetups in New York and Boston.',
        confidence: 78,
        type: 'opportunity',
        category: 'events',
        generatedAt: new Date()
      }
    ];

    return insights;
  } catch (error) {
    console.error('Generate AI insights error:', error);
    return [];
  }
}

// Helper function to generate comprehensive analytics data
async function generateAnalyticsData(period) {
  const basicAnalytics = await generateBasicAnalytics(period);
  const aiInsights = await generateAIInsights();
  
  return {
    ...basicAnalytics,
    aiInsights
  };
}

module.exports = router;
