const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Event title is required'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Event description is required'],
    maxlength: [2000, 'Description cannot be more than 2000 characters']
  },
  type: {
    type: String,
    enum: ['Networking', 'Workshop', 'Panel', 'Sports', 'Competition', 'Reunion', 'Conference', 'Social'],
    required: [true, 'Event type is required']
  },
  date: {
    type: Date,
    required: [true, 'Event date is required']
  },
  time: {
    type: String,
    required: [true, 'Event time is required'],
    maxlength: [50, 'Time format cannot be more than 50 characters']
  },
  location: {
    type: String,
    required: [true, 'Event location is required'],
    maxlength: [200, 'Location cannot be more than 200 characters']
  },
  capacity: {
    type: Number,
    required: [true, 'Event capacity is required'],
    min: [1, 'Capacity must be at least 1'],
    max: [10000, 'Capacity cannot exceed 10000']
  },
  registered: {
    type: Number,
    default: 0,
    min: [0, 'Registered count cannot be negative']
  },
  price: {
    type: String,
    default: 'Free',
    maxlength: [50, 'Price format cannot be more than 50 characters']
  },
  organizer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Organizer is required']
  },
  image: {
    type: String,
    default: null
  },
  tags: [{
    type: String,
    trim: true
  }],
  requirements: {
    type: String,
    maxlength: [1000, 'Requirements cannot be more than 1000 characters']
  },
  agenda: [{
    time: {
      type: String,
      required: true
    },
    activity: {
      type: String,
      required: true
    },
    speaker: {
      type: String
    }
  }],
  speakers: [{
    name: {
      type: String,
      required: true
    },
    title: {
      type: String
    },
    company: {
      type: String
    },
    bio: {
      type: String
    },
    image: {
      type: String
    }
  }],
  status: {
    type: String,
    enum: ['draft', 'published', 'cancelled', 'completed'],
    default: 'draft'
  },
  isVirtual: {
    type: Boolean,
    default: false
  },
  meetingLink: {
    type: String
  },
  registrationDeadline: {
    type: Date
  },
  isActive: {
    type: Boolean,
    default: true
  },
  stats: {
    views: {
      type: Number,
      default: 0
    },
    shares: {
      type: Number,
      default: 0
    },
    bookmarks: {
      type: Number,
      default: 0
    }
  }
}, {
  timestamps: true
});

// Index for better query performance
eventSchema.index({ date: 1 });
eventSchema.index({ type: 1 });
eventSchema.index({ status: 1 });
eventSchema.index({ organizer: 1 });
eventSchema.index({ tags: 1 });
eventSchema.index({ createdAt: -1 });

// Virtual for registration percentage
eventSchema.virtual('registrationPercentage').get(function() {
  return Math.round((this.registered / this.capacity) * 100);
});

// Virtual for days until event
eventSchema.virtual('daysUntilEvent').get(function() {
  const now = new Date();
  const eventDate = new Date(this.date);
  const diffTime = eventDate - now;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
});

// Virtual for is full
eventSchema.virtual('isFull').get(function() {
  return this.registered >= this.capacity;
});

// Virtual for is past
eventSchema.virtual('isPast').get(function() {
  return new Date(this.date) < new Date();
});

// Virtual for is upcoming
eventSchema.virtual('isUpcoming').get(function() {
  const now = new Date();
  const eventDate = new Date(this.date);
  return eventDate > now && this.daysUntilEvent <= 30;
});

// Ensure virtual fields are serialized
eventSchema.set('toJSON', { virtuals: true });
eventSchema.set('toObject', { virtuals: true });

// Pre-save middleware to validate capacity
eventSchema.pre('save', function(next) {
  if (this.registered > this.capacity) {
    return next(new Error('Registered count cannot exceed capacity'));
  }
  next();
});

module.exports = mongoose.model('Event', eventSchema);
