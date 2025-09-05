const express = require('express');
const Mentorship = require('../models/Mentorship');
const User = require('../models/User');
const { auth } = require('../middleware/auth');
const { validateMentorshipRequest } = require('../middleware/validation');

const router = express.Router();

// @route   GET /api/mentorship
// @desc    Get user's mentorship requests and sessions
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const { type = 'all', status, page = 1, limit = 10 } = req.query;

    let filter = {};
    
    if (type === 'mentor') {
      filter.mentor = req.user._id;
    } else if (type === 'mentee') {
      filter.mentee = req.user._id;
    } else {
      filter.$or = [
        { mentor: req.user._id },
        { mentee: req.user._id }
      ];
    }

    if (status) {
      filter.status = status;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const mentorships = await Mentorship.find(filter)
      .populate('mentor', 'name email profile.company profile.position profile.skills')
      .populate('mentee', 'name email profile.major profile.graduationYear')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Mentorship.countDocuments(filter);

    res.json({
      success: true,
      count: mentorships.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      data: mentorships
    });
  } catch (error) {
    console.error('Get mentorships error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   POST /api/mentorship/request
// @desc    Create mentorship request
// @access  Private
router.post('/request', auth, validateMentorshipRequest, async (req, res) => {
  try {
    const { mentorId, message, goals, timeline, preferredMeeting } = req.body;

    // Check if mentor exists and is active
    const mentor = await User.findById(mentorId);
    if (!mentor || !mentor.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Mentor not found or inactive'
      });
    }

    // Check if user is trying to request themselves
    if (mentorId === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: 'Cannot request mentorship from yourself'
      });
    }

    // Check if there's already a pending or active mentorship
    const existingMentorship = await Mentorship.findOne({
      mentor: mentorId,
      mentee: req.user._id,
      status: { $in: ['pending', 'approved', 'in-progress'] }
    });

    if (existingMentorship) {
      return res.status(400).json({
        success: false,
        message: 'You already have an active mentorship request with this mentor'
      });
    }

    // Create mentorship request
    const mentorship = await Mentorship.create({
      mentor: mentorId,
      mentee: req.user._id,
      request: {
        message,
        goals,
        timeline,
        preferredMeeting
      }
    });

    // Populate the response
    await mentorship.populate([
      { path: 'mentor', select: 'name email profile.company profile.position' },
      { path: 'mentee', select: 'name email profile.major' }
    ]);

    res.status(201).json({
      success: true,
      message: 'Mentorship request sent successfully',
      data: mentorship
    });
  } catch (error) {
    console.error('Create mentorship request error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   PUT /api/mentorship/:id/status
// @desc    Update mentorship status (approve/reject)
// @access  Private
router.put('/:id/status', auth, async (req, res) => {
  try {
    const { status } = req.body;
    const { id } = req.params;

    if (!['approved', 'rejected', 'completed', 'cancelled'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }

    const mentorship = await Mentorship.findById(id);
    if (!mentorship) {
      return res.status(404).json({
        success: false,
        message: 'Mentorship not found'
      });
    }

    // Check if user is the mentor
    if (mentorship.mentor.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this mentorship'
      });
    }

    // Update status
    mentorship.status = status;
    await mentorship.save();

    // Populate the response
    await mentorship.populate([
      { path: 'mentor', select: 'name email profile.company profile.position' },
      { path: 'mentee', select: 'name email profile.major' }
    ]);

    res.json({
      success: true,
      message: `Mentorship ${status} successfully`,
      data: mentorship
    });
  } catch (error) {
    console.error('Update mentorship status error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   POST /api/mentorship/:id/sessions
// @desc    Add mentorship session
// @access  Private
router.post('/:id/sessions', auth, async (req, res) => {
  try {
    const { date, duration, type, notes, rating, feedback } = req.body;
    const { id } = req.params;

    const mentorship = await Mentorship.findById(id);
    if (!mentorship) {
      return res.status(404).json({
        success: false,
        message: 'Mentorship not found'
      });
    }

    // Check if user is part of this mentorship
    if (mentorship.mentor.toString() !== req.user._id.toString() && 
        mentorship.mentee.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to add sessions to this mentorship'
      });
    }

    // Add session
    mentorship.sessions.push({
      date,
      duration,
      type,
      notes,
      rating,
      feedback
    });

    await mentorship.save();

    // Populate the response
    await mentorship.populate([
      { path: 'mentor', select: 'name email profile.company profile.position' },
      { path: 'mentee', select: 'name email profile.major' }
    ]);

    res.json({
      success: true,
      message: 'Session added successfully',
      data: mentorship
    });
  } catch (error) {
    console.error('Add mentorship session error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/mentorship/recommendations
// @desc    Get mentor recommendations for user
// @access  Private
router.get('/recommendations', auth, async (req, res) => {
  try {
    const { field, location, limit = 10 } = req.query;

    // Build filter for mentors
    const filter = {
      role: 'alumni',
      isActive: true,
      _id: { $ne: req.user._id } // Exclude current user
    };

    if (field) {
      filter['profile.skills'] = { $in: [new RegExp(field, 'i')] };
    }

    if (location) {
      filter['profile.location'] = new RegExp(location, 'i');
    }

    // Get recommended mentors
    const mentors = await User.find(filter)
      .select('name email profile.company profile.position profile.skills profile.location stats.mentorshipSessions')
      .sort({ 'stats.mentorshipSessions': -1 })
      .limit(parseInt(limit));

    // Filter out mentors with existing active mentorships
    const mentorIds = mentors.map(mentor => mentor._id);
    const existingMentorships = await Mentorship.find({
      mentor: { $in: mentorIds },
      mentee: req.user._id,
      status: { $in: ['pending', 'approved', 'in-progress'] }
    });

    const existingMentorIds = existingMentorships.map(m => m.mentor.toString());
    const availableMentors = mentors.filter(mentor => 
      !existingMentorIds.includes(mentor._id.toString())
    );

    res.json({
      success: true,
      count: availableMentors.length,
      data: availableMentors
    });
  } catch (error) {
    console.error('Get mentor recommendations error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/mentorship/stats
// @desc    Get mentorship statistics
// @access  Private
router.get('/stats', auth, async (req, res) => {
  try {
    const userId = req.user._id;

    // Get user's mentorship stats
    const totalRequests = await Mentorship.countDocuments({
      $or: [{ mentor: userId }, { mentee: userId }]
    });

    const activeMentorships = await Mentorship.countDocuments({
      $or: [{ mentor: userId }, { mentee: userId }],
      status: { $in: ['approved', 'in-progress'] }
    });

    const completedMentorships = await Mentorship.countDocuments({
      $or: [{ mentor: userId }, { mentee: userId }],
      status: 'completed'
    });

    // Get total sessions and average rating
    const mentorships = await Mentorship.find({
      $or: [{ mentor: userId }, { mentee: userId }]
    });

    const totalSessions = mentorships.reduce((sum, m) => sum + m.sessions.length, 0);
    const allRatings = mentorships.flatMap(m => m.sessions.map(s => s.rating).filter(r => r));
    const averageRating = allRatings.length > 0 
      ? allRatings.reduce((sum, rating) => sum + rating, 0) / allRatings.length 
      : 0;

    res.json({
      success: true,
      data: {
        totalRequests,
        activeMentorships,
        completedMentorships,
        totalSessions,
        averageRating: Math.round(averageRating * 10) / 10
      }
    });
  } catch (error) {
    console.error('Get mentorship stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/mentorship/:id
// @desc    Get single mentorship details
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const mentorship = await Mentorship.findById(req.params.id)
      .populate('mentor', 'name email profile.company profile.position profile.skills')
      .populate('mentee', 'name email profile.major profile.graduationYear');

    if (!mentorship) {
      return res.status(404).json({
        success: false,
        message: 'Mentorship not found'
      });
    }

    // Check if user is part of this mentorship
    if (mentorship.mentor._id.toString() !== req.user._id.toString() && 
        mentorship.mentee._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this mentorship'
      });
    }

    res.json({
      success: true,
      data: mentorship
    });
  } catch (error) {
    console.error('Get mentorship error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;
