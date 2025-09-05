# AlumniConnect

A modern alumni-student engagement platform that centralizes mentorship, job postings, events, and institutional analytics. Built with React, Node.js, MongoDB, and AI microservices.

![AlumniConnect](https://img.shields.io/badge/Status-Ready%20to%20Deploy-green)
![React](https://img.shields.io/badge/React-18.2.0-blue)
![Node.js](https://img.shields.io/badge/Node.js-18.x-green)
![MongoDB](https://img.shields.io/badge/MongoDB-7.0-green)
![Docker](https://img.shields.io/badge/Docker-Ready-blue)

## 🚀 Features

- **User Management**: Alumni, student, and faculty registration with role-based access
- **Mentorship Program**: AI-powered mentor matching and session management
- **Job Board**: Alumni-posted job opportunities with application tracking
- **Event Management**: Create, manage, and register for alumni events
- **Analytics Dashboard**: Comprehensive insights and AI-powered recommendations
- **Modern UI**: Glassmorphic design with smooth animations and responsive layout

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend       │    │   AI Service    │
│   (React)       │◄──►│   (Express)     │◄──►│   (Flask)       │
│   Port: 3000    │    │   Port: 5000    │    │   Port: 8000    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         └───────────────────────┼───────────────────────┘
                                 │
                    ┌─────────────────┐
                    │   MongoDB       │
                    │   Port: 27017   │
                    └─────────────────┘
```

## 🛠️ Tech Stack

### Frontend

- **React 18** with functional components and hooks
- **TailwindCSS** for styling with custom glassmorphic design
- **React Router** for navigation
- **Axios** for API communication
- **Recharts** for data visualization
- **Lucide React** for icons

### Backend

- **Node.js** with Express.js framework
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **Bcrypt** for password hashing
- **Express Validator** for input validation
- **Helmet** for security headers

### AI Service

- **Flask** with RESTful API
- **Python 3.11** with ML libraries
- **MongoDB** integration for data access
- **Gunicorn** for production deployment

### Infrastructure

- **Docker** containerization
- **Docker Compose** for orchestration
- **Nginx** reverse proxy and load balancer
- **Redis** for caching and sessions
- **Prometheus & Grafana** for monitoring

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Python 3.11+
- Docker and Docker Compose
- MongoDB (or use Docker)

### Option 1: Docker Compose (Recommended)

1. **Clone the repository**

```bash
git clone <repository-url>
cd alumni-connect
```

2. **Start all services**

```bash
docker-compose up -d
```

3. **Access the application**

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- AI Service: http://localhost:8000
- MongoDB: localhost:27017

### Option 2: Manual Setup

1. **Install dependencies**

```bash
# Install all dependencies
npm run install-all

# Or install individually
cd frontend && npm install
cd ../backend && npm install
cd ../ai-service && pip install -r requirements.txt
```

2. **Set up environment variables**

```bash
# Backend
cp backend/env.example backend/.env
# Edit backend/.env with your configuration

# AI Service
cp ai-service/env.example ai-service/.env
# Edit ai-service/.env with your configuration
```

3. **Start MongoDB**

```bash
# Using Docker
docker run -d -p 27017:27017 --name mongodb mongo:7.0

# Or install MongoDB locally
```

4. **Start the services**

```bash
# Terminal 1: Backend
cd backend && npm run dev

# Terminal 2: AI Service
cd ai-service && python app.py

# Terminal 3: Frontend
cd frontend && npm start
```

## 📁 Project Structure

```
alumni-connect/
├── frontend/                 # React frontend application
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── contexts/       # React contexts
│   │   └── App.js          # Main app component
│   ├── Dockerfile          # Frontend Docker configuration
│   └── package.json
├── backend/                 # Express.js backend API
│   ├── models/             # MongoDB models
│   ├── routes/             # API routes
│   ├── middleware/         # Custom middleware
│   ├── Dockerfile          # Backend Docker configuration
│   └── package.json
├── ai-service/             # Flask AI microservice
│   ├── app.py              # Main Flask application
│   ├── requirements.txt    # Python dependencies
│   └── Dockerfile          # AI service Docker configuration
├── deployment/             # Deployment configurations
│   ├── docker-compose.prod.yml
│   ├── nginx.conf
│   └── prometheus.yml
├── docker-compose.yml      # Development Docker Compose
└── README.md
```

## 🔧 Configuration

### Environment Variables

#### Backend (.env)

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/alumni-connect
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRE=7d
AI_SERVICE_URL=http://localhost:8000
```

#### AI Service (.env)

```env
PORT=8000
FLASK_ENV=development
SECRET_KEY=your-ai-service-secret-key-here
MONGODB_URI=mongodb://localhost:27017/alumni-connect
```

### Database Setup

The application automatically creates the necessary collections and indexes on first run. A default admin user is created:

- **Email**: admin@alumniconnect.com
- **Password**: password
- **Role**: admin

## 📊 API Documentation

### Authentication Endpoints

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile

### Alumni Endpoints

- `GET /api/alumni` - Get all alumni with filtering
- `GET /api/alumni/:id` - Get single alumni profile
- `GET /api/alumni/mentors/available` - Get available mentors

### Mentorship Endpoints

- `GET /api/mentorship` - Get user's mentorship requests
- `POST /api/mentorship/request` - Create mentorship request
- `PUT /api/mentorship/:id/status` - Update mentorship status
- `GET /api/mentorship/recommendations` - Get mentor recommendations

### Events Endpoints

- `GET /api/events` - Get all events
- `POST /api/events` - Create new event
- `POST /api/events/:id/register` - Register for event
- `GET /api/events/upcoming` - Get upcoming events

### Jobs Endpoints

- `GET /api/jobs` - Get all job postings
- `POST /api/jobs` - Create job posting
- `POST /api/jobs/:id/apply` - Apply for job
- `GET /api/jobs/recent` - Get recent job postings

### Analytics Endpoints

- `GET /api/analytics/overview` - Get analytics overview
- `GET /api/analytics/trends` - Get analytics trends
- `GET /api/analytics/ai-insights` - Get AI-powered insights

### AI Service Endpoints

- `GET /ai/health` - AI service health check
- `POST /ai/recommend-mentor` - Get mentor recommendations
- `POST /ai/analyze-engagement` - Analyze user engagement
- `POST /ai/recommend-content` - Get content recommendations
- `POST /ai/analyze-sentiment` - Analyze sentiment in text

## 🎨 UI Components

### Design System

- **Primary Colors**: Teal Green (#14B8A6) to Deep Purple (#7C3AED)
- **Accent Colors**: Beige (#FDF6E3), Sage (#D9F99D), Coral (#FECACA)
- **Background**: Off-white (#FAFAF9) with white glassmorphic cards
- **Typography**: Inter and Poppins fonts

### Key Components

- `Card` - Glassmorphic card component with hover effects
- `Form` - Reusable form components with validation
- `Chart` - Data visualization components using Recharts
- `Navbar` - Responsive navigation with user menu
- `ProtectedRoute` - Route protection with authentication

## 🚀 Deployment

### Development

```bash
docker-compose up -d
```

### Production

```bash
# Copy production environment file
cp deployment/env.prod.example deployment/.env.prod

# Edit production configuration
nano deployment/.env.prod

# Deploy with production compose file
docker-compose -f deployment/docker-compose.prod.yml up -d
```

### Monitoring

- **Prometheus**: http://localhost:9090
- **Grafana**: http://localhost:3001
- **Health Checks**: http://localhost/health

## 🧪 Testing

### Frontend Tests

```bash
cd frontend
npm test
```

### Backend Tests

```bash
cd backend
npm test
```

### AI Service Tests

```bash
cd ai-service
python -m pytest tests/ -v
```

### Integration Tests

```bash
# Run all tests
npm run test:all
```

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Input validation and sanitization
- Rate limiting
- CORS configuration
- Security headers with Helmet
- SQL injection prevention
- XSS protection

## 📈 Performance Optimizations

- React code splitting and lazy loading
- Image optimization
- Gzip compression
- Database indexing
- Redis caching
- CDN-ready static assets
- Docker multi-stage builds

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:

- Create an issue in the repository
- Check the documentation
- Review the API endpoints

## 🗺️ Roadmap

- [ ] OAuth integration (Google, LinkedIn)
- [ ] Real-time chat for mentorship
- [ ] Mobile app (React Native)
- [ ] Advanced AI features
- [ ] Multi-language support
- [ ] Advanced analytics
- [ ] Email notifications
- [ ] File upload system

## 🙏 Acknowledgments

- React team for the amazing framework
- TailwindCSS for the utility-first CSS framework
- MongoDB for the flexible database
- Docker for containerization
- All open-source contributors

---

**Ready to connect alumni and students? Start with `docker-compose up -d` and visit http://localhost:3000!** 🚀
