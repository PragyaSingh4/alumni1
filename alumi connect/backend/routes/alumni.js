const express = require('express');
const User = require('../models/User');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/alumni
// @desc    Get all alumni with filtering and pagination
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search,
      role,
      graduationYear,
      major,
      location,
      company,
      skills
    } = req.query;

    // Build filter object
    const filter = { isActive: true };
    
    if (role) filter.role = role;
    if (graduationYear) filter['profile.graduationYear'] = graduationYear;
    if (major) filter['profile.major'] = new RegExp(major, 'i');
    if (location) filter['profile.location'] = new RegExp(location, 'i');
    if (company) filter['profile.company'] = new RegExp(company, 'i');
    if (skills) {
      const skillArray = skills.split(',').map(skill => skill.trim());
      filter['profile.skills'] = { $in: skillArray };
    }

    // Add search functionality
    if (search) {
      filter.$or = [
        { name: new RegExp(search, 'i') },
        { 'profile.company': new RegExp(search, 'i') },
        { 'profile.position': new RegExp(search, 'i') },
        { 'profile.major': new RegExp(search, 'i') }
      ];
    }

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Execute query
    const alumni = await User.find(filter)
      .select('-password -__v')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await User.countDocuments(filter);

    res.json({
      success: true,
      count: alumni.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      data: alumni
    });
  } catch (error) {
    console.error('Get alumni error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/alumni/:id
// @desc    Get single alumni profile
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const alumni = await User.findById(req.params.id).select('-password -__v');
    
    if (!alumni) {
      return res.status(404).json({
        success: false,
        message: 'Alumni not found'
      });
    }

    if (!alumni.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Alumni profile is not available'
      });
    }

    res.json({
      success: true,
      data: alumni
    });
  } catch (error) {
    console.error('Get alumni error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/alumni/stats/overview
// @desc    Get alumni statistics overview
// @access  Private
router.get('/stats/overview', auth, async (req, res) => {
  try {
    const totalAlumni = await User.countDocuments({ role: 'alumni', isActive: true });
    const totalStudents = await User.countDocuments({ role: 'student', isActive: true });
    const totalFaculty = await User.countDocuments({ role: 'faculty', isActive: true });

    // Get alumni by graduation year (last 10 years)
    const currentYear = new Date().getFullYear();
    const graduationYears = await User.aggregate([
      {
        $match: {
          role: 'alumni',
          isActive: true,
          'profile.graduationYear': { $gte: currentYear - 10 }
        }
      },
      {
        $group: {
          _id: '$profile.graduationYear',
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: -1 } }
    ]);

    // Get alumni by major
    const majors = await User.aggregate([
      {
        $match: {
          role: 'alumni',
          isActive: true,
          'profile.major': { $exists: true, $ne: null }
        }
      },
      {
        $group: {
          _id: '$profile.major',
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    // Get alumni by location
    const locations = await User.aggregate([
      {
        $match: {
          role: 'alumni',
          isActive: true,
          'profile.location': { $exists: true, $ne: null }
        }
      },
      {
        $group: {
          _id: '$profile.location',
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    res.json({
      success: true,
      data: {
        totalAlumni,
        totalStudents,
        totalFaculty,
        graduationYears,
        majors,
        locations
      }
    });
  } catch (error) {
    console.error('Get alumni stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/alumni/search/suggestions
// @desc    Get search suggestions for alumni
// @access  Private
router.get('/search/suggestions', auth, async (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q || q.length < 2) {
      return res.json({
        success: true,
        data: []
      });
    }

    const suggestions = await User.find({
      isActive: true,
      $or: [
        { name: new RegExp(q, 'i') },
        { 'profile.company': new RegExp(q, 'i') },
        { 'profile.position': new RegExp(q, 'i') },
        { 'profile.major': new RegExp(q, 'i') }
      ]
    })
    .select('name profile.company profile.position profile.major')
    .limit(10);

    res.json({
      success: true,
      data: suggestions
    });
  } catch (error) {
    console.error('Get search suggestions error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   POST /api/alumni/:id/connect
// @desc    Send connection request to alumni
// @access  Private
router.post('/:id/connect', auth, async (req, res) => {
  try {
    const targetUser = await User.findById(req.params.id);
    
    if (!targetUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    if (targetUser._id.toString() === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: 'Cannot connect to yourself'
      });
    }

    // Here you would implement connection logic
    // For now, we'll just return a success message
    res.json({
      success: true,
      message: 'Connection request sent successfully'
    });
  } catch (error) {
    console.error('Send connection error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/alumni/mentors/available
// @desc    Get available mentors
// @access  Private
router.get('/mentors/available', auth, async (req, res) => {
  try {
    const { field, experience, location } = req.query;

    const filter = {
      role: 'alumni',
      isActive: true,
      'profile.skills': { $exists: true, $ne: [] }
    };

    if (field) {
      filter['profile.skills'] = { $in: [new RegExp(field, 'i')] };
    }

    if (location) {
      filter['profile.location'] = new RegExp(location, 'i');
    }

    const mentors = await User.find(filter)
      .select('-password -__v')
      .sort({ 'stats.mentorshipSessions': -1 })
      .limit(20);

    res.json({
      success: true,
      count: mentors.length,
      data: mentors
    });
  } catch (error) {
    console.error('Get available mentors error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   PUT /api/alumni/:id
// @desc    Update alumni profile (admin only)
// @access  Private/Admin
router.put('/:id', auth, authorize('admin'), async (req, res) => {
  try {
    const alumni = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).select('-password -__v');

    if (!alumni) {
      return res.status(404).json({
        success: false,
        message: 'Alumni not found'
      });
    }

    res.json({
      success: true,
      message: 'Alumni profile updated successfully',
      data: alumni
    });
  } catch (error) {
    console.error('Update alumni error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   DELETE /api/alumni/:id
// @desc    Deactivate alumni account (admin only)
// @access  Private/Admin
router.delete('/:id', auth, authorize('admin'), async (req, res) => {
  try {
    const alumni = await User.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    ).select('-password -__v');

    if (!alumni) {
      return res.status(404).json({
        success: false,
        message: 'Alumni not found'
      });
    }

    res.json({
      success: true,
      message: 'Alumni account deactivated successfully'
    });
  } catch (error) {
    console.error('Deactivate alumni error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;
