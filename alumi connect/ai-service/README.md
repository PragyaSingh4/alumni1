# AlumniConnect AI Service

AI-powered microservice for AlumniConnect platform providing intelligent recommendations, analytics, and insights.

## Features

- **Mentor Recommendations**: AI-powered mentor matching based on user profiles and preferences
- **Engagement Analysis**: Analyze user engagement patterns and provide insights
- **Content Recommendations**: Recommend relevant events, jobs, and mentorship opportunities
- **Sentiment Analysis**: Analyze sentiment in user feedback and communications
- **Predictive Analytics**: Generate predictions for user engagement and platform metrics

## API Endpoints

### Health Check

- `GET /health` - Service health status

### Mentor Recommendations

- `POST /recommend-mentor` - Get AI-powered mentor recommendations

### Engagement Analysis

- `POST /analyze-engagement` - Analyze user engagement patterns

### Content Recommendations

- `POST /recommend-content` - Get personalized content recommendations

### Sentiment Analysis

- `POST /analyze-sentiment` - Analyze sentiment in text

### Predictive Analytics

- `POST /predictive-analytics` - Generate predictive insights

## Setup

1. Install dependencies:

```bash
pip install -r requirements.txt
```

2. Copy environment file:

```bash
cp env.example .env
```

3. Update `.env` with your configuration

4. Run the service:

```bash
python app.py
```

The service will start on port 8000 by default.

## Development

For development with auto-reload:

```bash
export FLASK_ENV=development
python app.py
```

## Production

For production deployment:

```bash
gunicorn -w 4 -b 0.0.0.0:8000 app:app
```

## API Usage Examples

### Mentor Recommendation

```bash
curl -X POST http://localhost:8000/recommend-mentor \
  -H "Content-Type: application/json" \
  -d '{
    "user_profile": {
      "field": "Technology",
      "experience_level": "Entry Level"
    },
    "preferences": {
      "field": "Technology",
      "location": "California"
    }
  }'
```

### Sentiment Analysis

```bash
curl -X POST http://localhost:8000/analyze-sentiment \
  -H "Content-Type: application/json" \
  -d '{
    "text": "I had a great experience with my mentor!",
    "type": "feedback"
  }'
```

## Future Enhancements

- Integration with external AI services (OpenAI, Google AI)
- Machine learning model training and deployment
- Real-time data processing
- Advanced recommendation algorithms
- Natural language processing capabilities
