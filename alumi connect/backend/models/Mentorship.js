const mongoose = require('mongoose');

const mentorshipSchema = new mongoose.Schema({
  mentor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Mentor is required']
  },
  mentee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Mentee is required']
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'in-progress', 'completed', 'cancelled'],
    default: 'pending'
  },
  request: {
    message: {
      type: String,
      required: [true, 'Message is required'],
      maxlength: [1000, 'Message cannot be more than 1000 characters']
    },
    goals: {
      type: String,
      required: [true, 'Goals are required'],
      maxlength: [500, 'Goals cannot be more than 500 characters']
    },
    timeline: {
      type: String,
      enum: ['1-2 weeks', '1 month', '2-3 months', '6+ months'],
      required: [true, 'Timeline is required']
    },
    preferredMeeting: {
      type: String,
      enum: ['online', 'in-person', 'both'],
      default: 'online'
    }
  },
  sessions: [{
    date: {
      type: Date,
      required: true
    },
    duration: {
      type: Number, // in minutes
      required: true
    },
    type: {
      type: String,
      enum: ['online', 'in-person'],
      required: true
    },
    notes: {
      type: String,
      maxlength: [1000, 'Notes cannot be more than 1000 characters']
    },
    rating: {
      type: Number,
      min: 1,
      max: 5
    },
    feedback: {
      type: String,
      maxlength: [500, 'Feedback cannot be more than 500 characters']
    }
  }],
  startDate: {
    type: Date
  },
  endDate: {
    type: Date
  },
  mentorNotes: {
    type: String,
    maxlength: [1000, 'Mentor notes cannot be more than 1000 characters']
  },
  menteeNotes: {
    type: String,
    maxlength: [1000, 'Mentee notes cannot be more than 1000 characters']
  },
  tags: [{
    type: String,
    trim: true
  }],
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Index for better query performance
mentorshipSchema.index({ mentor: 1, status: 1 });
mentorshipSchema.index({ mentee: 1, status: 1 });
mentorshipSchema.index({ status: 1 });
mentorshipSchema.index({ createdAt: -1 });

// Virtual for total sessions
mentorshipSchema.virtual('totalSessions').get(function() {
  return this.sessions.length;
});

// Virtual for average rating
mentorshipSchema.virtual('averageRating').get(function() {
  const ratedSessions = this.sessions.filter(session => session.rating);
  if (ratedSessions.length === 0) return 0;
  
  const totalRating = ratedSessions.reduce((sum, session) => sum + session.rating, 0);
  return totalRating / ratedSessions.length;
});

// Virtual for total duration
mentorshipSchema.virtual('totalDuration').get(function() {
  return this.sessions.reduce((total, session) => total + session.duration, 0);
});

// Ensure virtual fields are serialized
mentorshipSchema.set('toJSON', { virtuals: true });
mentorshipSchema.set('toObject', { virtuals: true });

// Pre-save middleware to set start/end dates
mentorshipSchema.pre('save', function(next) {
  if (this.isModified('status')) {
    if (this.status === 'approved' && !this.startDate) {
      this.startDate = new Date();
    }
    if (this.status === 'completed' && !this.endDate) {
      this.endDate = new Date();
    }
  }
  next();
});

module.exports = mongoose.model('Mentorship', mentorshipSchema);
