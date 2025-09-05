from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_restful import Api, Resource
import os
from dotenv import load_dotenv
import logging
from datetime import datetime, timedelta
import json

# Load environment variables
load_dotenv()

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)
CORS(app)
api = Api(app)

# Configuration
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'your-secret-key-here')
AI_SERVICE_VERSION = '1.0.0'

class HealthCheck(Resource):
    """Health check endpoint"""
    def get(self):
        return {
            'status': 'healthy',
            'service': 'alumni-connect-ai',
            'version': AI_SERVICE_VERSION,
            'timestamp': datetime.utcnow().isoformat()
        }

class MentorRecommendation(Resource):
    """AI-powered mentor recommendation system"""
    def post(self):
        try:
            data = request.get_json()
            
            # Extract user preferences and profile
            user_profile = data.get('user_profile', {})
            preferences = data.get('preferences', {})
            
            # Mock AI recommendation logic
            # In a real implementation, this would use ML models
            recommendations = self._generate_mentor_recommendations(user_profile, preferences)
            
            return {
                'success': True,
                'recommendations': recommendations,
                'algorithm_version': 'v1.0',
                'confidence_score': 0.85
            }
            
        except Exception as e:
            logger.error(f"Error in mentor recommendation: {str(e)}")
            return {
                'success': False,
                'error': 'Failed to generate mentor recommendations',
                'message': str(e)
            }, 500
    
    def _generate_mentor_recommendations(self, user_profile, preferences):
        """Generate mentor recommendations based on user profile and preferences"""
        # Mock data - in real implementation, this would query the database
        # and use ML algorithms to find the best matches
        
        field = preferences.get('field', 'Technology')
        experience_level = preferences.get('experience_level', 'Entry Level')
        location = preferences.get('location', '')
        
        # Mock recommendation algorithm
        mock_mentors = [
            {
                'mentor_id': 'mentor_001',
                'name': 'Sarah Johnson',
                'company': 'Google',
                'position': 'Senior Software Engineer',
                'field': 'Technology',
                'experience_years': 8,
                'location': 'Mountain View, CA',
                'match_score': 0.95,
                'reasoning': 'Strong match in technology field with relevant experience',
                'skills': ['React', 'Node.js', 'Python', 'AWS', 'System Design'],
                'rating': 4.9,
                'sessions_completed': 45
            },
            {
                'mentor_id': 'mentor_002',
                'name': 'Michael Chen',
                'company': 'Microsoft',
                'position': 'Product Manager',
                'field': 'Product Management',
                'experience_years': 6,
                'location': 'Seattle, WA',
                'match_score': 0.88,
                'reasoning': 'Excellent product management experience and leadership skills',
                'skills': ['Product Strategy', 'User Research', 'Analytics', 'Agile'],
                'rating': 4.8,
                'sessions_completed': 38
            },
            {
                'mentor_id': 'mentor_003',
                'name': 'Emily Rodriguez',
                'company': 'Netflix',
                'position': 'Data Scientist',
                'field': 'Data Science',
                'experience_years': 5,
                'location': 'Los Gatos, CA',
                'match_score': 0.82,
                'reasoning': 'Strong data science background with ML expertise',
                'skills': ['Python', 'Machine Learning', 'Statistics', 'SQL'],
                'rating': 4.9,
                'sessions_completed': 42
            }
        ]
        
        # Filter and rank based on preferences
        filtered_mentors = []
        for mentor in mock_mentors:
            if field.lower() in mentor['field'].lower():
                # Adjust match score based on location preference
                if location and location.lower() in mentor['location'].lower():
                    mentor['match_score'] += 0.1
                
                # Adjust based on experience level
                if experience_level == 'Entry Level' and mentor['experience_years'] <= 3:
                    mentor['match_score'] += 0.05
                elif experience_level == 'Senior Level' and mentor['experience_years'] >= 7:
                    mentor['match_score'] += 0.05
                
                filtered_mentors.append(mentor)
        
        # Sort by match score
        filtered_mentors.sort(key=lambda x: x['match_score'], reverse=True)
        
        return filtered_mentors[:5]  # Return top 5 recommendations

class EngagementAnalysis(Resource):
    """Analyze user engagement patterns"""
    def post(self):
        try:
            data = request.get_json()
            user_id = data.get('user_id')
            time_period = data.get('time_period', '30d')
            
            # Mock engagement analysis
            analysis = self._analyze_engagement(user_id, time_period)
            
            return {
                'success': True,
                'analysis': analysis,
                'generated_at': datetime.utcnow().isoformat()
            }
            
        except Exception as e:
            logger.error(f"Error in engagement analysis: {str(e)}")
            return {
                'success': False,
                'error': 'Failed to analyze engagement',
                'message': str(e)
            }, 500
    
    def _analyze_engagement(self, user_id, time_period):
        """Analyze user engagement patterns"""
        # Mock analysis - in real implementation, this would analyze actual user data
        
        return {
            'user_id': user_id,
            'engagement_score': 0.78,
            'activity_level': 'High',
            'preferred_activities': ['mentorship', 'events', 'networking'],
            'peak_activity_times': ['Tuesday 7-9 PM', 'Wednesday 6-8 PM'],
            'recommendations': [
                'Consider attending more networking events to increase connections',
                'Your mentorship engagement is excellent - consider becoming a mentor',
                'Try participating in more job-related activities'
            ],
            'trends': {
                'mentorship_engagement': '+25%',
                'event_participation': '+15%',
                'job_applications': '+10%'
            }
        }

class ContentRecommendation(Resource):
    """Recommend relevant content to users"""
    def post(self):
        try:
            data = request.get_json()
            user_profile = data.get('user_profile', {})
            content_type = data.get('content_type', 'all')
            
            # Generate content recommendations
            recommendations = self._recommend_content(user_profile, content_type)
            
            return {
                'success': True,
                'recommendations': recommendations,
                'content_type': content_type
            }
            
        except Exception as e:
            logger.error(f"Error in content recommendation: {str(e)}")
            return {
                'success': False,
                'error': 'Failed to generate content recommendations',
                'message': str(e)
            }, 500
    
    def _recommend_content(self, user_profile, content_type):
        """Recommend relevant content based on user profile"""
        # Mock content recommendations
        mock_content = {
            'events': [
                {
                    'event_id': 'event_001',
                    'title': 'Tech Alumni Meetup 2024',
                    'type': 'Networking',
                    'relevance_score': 0.92,
                    'reason': 'Matches your technology background and networking interests'
                },
                {
                    'event_id': 'event_002',
                    'title': 'Career Development Workshop',
                    'type': 'Workshop',
                    'relevance_score': 0.85,
                    'reason': 'High relevance for career advancement'
                }
            ],
            'jobs': [
                {
                    'job_id': 'job_001',
                    'title': 'Senior Software Engineer',
                    'company': 'Google',
                    'relevance_score': 0.95,
                    'reason': 'Perfect match for your skills and experience level'
                },
                {
                    'job_id': 'job_002',
                    'title': 'Product Manager',
                    'company': 'Microsoft',
                    'relevance_score': 0.78,
                    'reason': 'Good match based on your career interests'
                }
            ],
            'mentorship': [
                {
                    'mentor_id': 'mentor_001',
                    'name': 'Sarah Johnson',
                    'field': 'Technology',
                    'relevance_score': 0.90,
                    'reason': 'Excellent match for your technology career goals'
                }
            ]
        }
        
        if content_type == 'all':
            return mock_content
        else:
            return mock_content.get(content_type, [])

class SentimentAnalysis(Resource):
    """Analyze sentiment in user feedback and communications"""
    def post(self):
        try:
            data = request.get_json()
            text = data.get('text', '')
            analysis_type = data.get('type', 'general')
            
            # Mock sentiment analysis
            sentiment = self._analyze_sentiment(text, analysis_type)
            
            return {
                'success': True,
                'sentiment': sentiment,
                'text_length': len(text),
                'analysis_type': analysis_type
            }
            
        except Exception as e:
            logger.error(f"Error in sentiment analysis: {str(e)}")
            return {
                'success': False,
                'error': 'Failed to analyze sentiment',
                'message': str(e)
            }, 500
    
    def _analyze_sentiment(self, text, analysis_type):
        """Analyze sentiment of the given text"""
        # Mock sentiment analysis - in real implementation, this would use NLP models
        
        # Simple keyword-based sentiment analysis
        positive_words = ['great', 'excellent', 'amazing', 'wonderful', 'fantastic', 'love', 'enjoy']
        negative_words = ['terrible', 'awful', 'hate', 'disappointed', 'frustrated', 'bad', 'poor']
        
        text_lower = text.lower()
        positive_count = sum(1 for word in positive_words if word in text_lower)
        negative_count = sum(1 for word in negative_words if word in text_lower)
        
        if positive_count > negative_count:
            sentiment_score = 0.7 + (positive_count * 0.1)
            sentiment_label = 'positive'
        elif negative_count > positive_count:
            sentiment_score = 0.3 - (negative_count * 0.1)
            sentiment_label = 'negative'
        else:
            sentiment_score = 0.5
            sentiment_label = 'neutral'
        
        return {
            'label': sentiment_label,
            'score': min(max(sentiment_score, 0.0), 1.0),
            'confidence': 0.85,
            'keywords': {
                'positive': positive_count,
                'negative': negative_count
            }
        }

class PredictiveAnalytics(Resource):
    """Generate predictive analytics and insights"""
    def post(self):
        try:
            data = request.get_json()
            metric = data.get('metric', 'user_engagement')
            time_horizon = data.get('time_horizon', '30d')
            
            # Generate predictive insights
            predictions = self._generate_predictions(metric, time_horizon)
            
            return {
                'success': True,
                'predictions': predictions,
                'metric': metric,
                'time_horizon': time_horizon,
                'model_version': 'v1.0'
            }
            
        except Exception as e:
            logger.error(f"Error in predictive analytics: {str(e)}")
            return {
                'success': False,
                'error': 'Failed to generate predictions',
                'message': str(e)
            }, 500
    
    def _generate_predictions(self, metric, time_horizon):
        """Generate predictive analytics"""
        # Mock predictions - in real implementation, this would use ML models
        
        base_values = {
            'user_engagement': 0.75,
            'mentorship_success': 0.82,
            'event_attendance': 0.68,
            'job_placement': 0.45
        }
        
        current_value = base_values.get(metric, 0.5)
        
        # Simulate trend prediction
        trend = 0.05  # 5% growth
        predicted_value = current_value * (1 + trend)
        
        return {
            'current_value': current_value,
            'predicted_value': predicted_value,
            'trend': f"+{trend*100:.1f}%",
            'confidence': 0.78,
            'factors': [
                'Historical data analysis',
                'Seasonal patterns',
                'User behavior trends',
                'Platform growth metrics'
            ],
            'recommendations': [
                f'Focus on improving {metric} through targeted initiatives',
                'Monitor key performance indicators closely',
                'Consider A/B testing for optimization'
            ]
        }

# API Routes
api.add_resource(HealthCheck, '/health')
api.add_resource(MentorRecommendation, '/recommend-mentor')
api.add_resource(EngagementAnalysis, '/analyze-engagement')
api.add_resource(ContentRecommendation, '/recommend-content')
api.add_resource(SentimentAnalysis, '/analyze-sentiment')
api.add_resource(PredictiveAnalytics, '/predictive-analytics')

# Error handlers
@app.errorhandler(404)
def not_found(error):
    return jsonify({
        'success': False,
        'error': 'Endpoint not found',
        'message': 'The requested AI service endpoint does not exist'
    }), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({
        'success': False,
        'error': 'Internal server error',
        'message': 'An unexpected error occurred in the AI service'
    }), 500

@app.errorhandler(400)
def bad_request(error):
    return jsonify({
        'success': False,
        'error': 'Bad request',
        'message': 'Invalid request data provided'
    }), 400

if __name__ == '__main__':
    port = int(os.getenv('PORT', 8000))
    debug = os.getenv('FLASK_ENV') == 'development'
    
    logger.info(f"Starting AlumniConnect AI Service on port {port}")
    logger.info(f"Debug mode: {debug}")
    
    app.run(host='0.0.0.0', port=port, debug=debug)
