// MongoDB initialization script
db = db.getSiblingDB('alumni-connect');

// Create collections with validation
db.createCollection('users', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['name', 'email', 'password', 'role'],
      properties: {
        name: {
          bsonType: 'string',
          description: 'Name must be a string and is required'
        },
        email: {
          bsonType: 'string',
          pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$',
          description: 'Email must be a valid email address and is required'
        },
        password: {
          bsonType: 'string',
          minLength: 6,
          description: 'Password must be a string with minimum 6 characters and is required'
        },
        role: {
          enum: ['alumni', 'student', 'faculty', 'admin'],
          description: 'Role must be one of: alumni, student, faculty, admin'
        }
      }
    }
  }
});

db.createCollection('mentorships');
db.createCollection('events');
db.createCollection('jobs');
db.createCollection('analytics');

// Create indexes for better performance
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ role: 1 });
db.users.createIndex({ 'profile.graduationYear': 1 });
db.users.createIndex({ 'profile.major': 1 });

db.mentorships.createIndex({ mentor: 1, status: 1 });
db.mentorships.createIndex({ mentee: 1, status: 1 });
db.mentorships.createIndex({ status: 1 });
db.mentorships.createIndex({ createdAt: -1 });

db.events.createIndex({ date: 1 });
db.events.createIndex({ type: 1 });
db.events.createIndex({ status: 1 });
db.events.createIndex({ organizer: 1 });
db.events.createIndex({ tags: 1 });

db.jobs.createIndex({ title: 'text', description: 'text', company: 'text' });
db.jobs.createIndex({ company: 1 });
db.jobs.createIndex({ location: 1 });
db.jobs.createIndex({ type: 1 });
db.jobs.createIndex({ experience: 1 });
db.jobs.createIndex({ status: 1 });
db.jobs.createIndex({ postedBy: 1 });

db.analytics.createIndex({ date: -1 });
db.analytics.createIndex({ period: 1, date: -1 });

// Create admin user
db.users.insertOne({
  name: 'Admin User',
  email: 'admin@alumniconnect.com',
  password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
  role: 'admin',
  profile: {
    graduationYear: 2020,
    major: 'Computer Science',
    company: 'AlumniConnect',
    position: 'System Administrator'
  },
  isVerified: true,
  isActive: true,
  createdAt: new Date(),
  updatedAt: new Date()
});

print('Database initialized successfully!');
