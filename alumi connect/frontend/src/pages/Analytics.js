import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import Chart from '../components/Chart';
import { 
  Users, 
  MessageCircle, 
  Briefcase, 
  Calendar,
  TrendingUp,
  TrendingDown,
  Activity,
  Target,
  Award,
  Globe
} from 'lucide-react';

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('6months');
  const [selectedMetric, setSelectedMetric] = useState('engagement');

  const [overviewStats, setOverviewStats] = useState({
    totalUsers: 1250,
    activeMentors: 89,
    mentorshipSessions: 156,
    jobPostings: 24,
    eventsHosted: 12,
    engagementRate: 78.5
  });

  const [engagementData] = useState([
    { name: 'Jan', value: 65 },
    { name: 'Feb', value: 72 },
    { name: 'Mar', value: 68 },
    { name: 'Apr', value: 78 },
    { name: 'May', value: 82 },
    { name: 'Jun', value: 85 }
  ]);

  const [mentorshipData] = useState([
    { name: 'Jan', value: 12 },
    { name: 'Feb', value: 19 },
    { name: 'Mar', value: 15 },
    { name: 'Apr', value: 25 },
    { name: 'May', value: 22 },
    { name: 'Jun', value: 30 }
  ]);

  const [userGrowthData] = useState([
    { name: 'Jan', value: 950 },
    { name: 'Feb', value: 1020 },
    { name: 'Mar', value: 1080 },
    { name: 'Apr', value: 1150 },
    { name: 'May', value: 1200 },
    { name: 'Jun', value: 1250 }
  ]);

  const [topMentors] = useState([
    { name: 'Sarah Johnson', sessions: 45, rating: 4.9, field: 'Technology' },
    { name: 'Michael Chen', sessions: 38, rating: 4.8, field: 'Product Management' },
    { name: 'Emily Rodriguez', sessions: 42, rating: 4.9, field: 'Data Science' },
    { name: 'David Kim', sessions: 35, rating: 4.7, field: 'Finance' },
    { name: 'Lisa Wang', sessions: 28, rating: 4.8, field: 'Marketing' }
  ]);

  const [popularFields] = useState([
    { name: 'Technology', value: 35, color: '#14B8A6' },
    { name: 'Product Management', value: 20, color: '#7C3AED' },
    { name: 'Data Science', value: 18, color: '#FDF6E3' },
    { name: 'Finance', value: 15, color: '#D9F99D' },
    { name: 'Marketing', value: 12, color: '#FECACA' }
  ]);

  const [geographicData] = useState([
    { name: 'California', value: 45, users: 562 },
    { name: 'New York', value: 20, users: 250 },
    { name: 'Washington', value: 15, users: 188 },
    { name: 'Texas', value: 12, users: 150 },
    { name: 'Other', value: 8, users: 100 }
  ]);

  const [recentActivity] = useState([
    {
      id: 1,
      type: 'mentorship',
      description: 'New mentorship session completed between Sarah Johnson and Alex Thompson',
      timestamp: '2 hours ago',
      impact: '+5 engagement points'
    },
    {
      id: 2,
      type: 'job',
      description: 'Google posted a new Software Engineer position',
      timestamp: '4 hours ago',
      impact: '+3 job applications'
    },
    {
      id: 3,
      type: 'event',
      description: 'Tech Alumni Meetup 2024 reached full capacity',
      timestamp: '1 day ago',
      impact: '+25 registrations'
    },
    {
      id: 4,
      type: 'user',
      description: '15 new alumni registered this week',
      timestamp: '2 days ago',
      impact: '+15 new users'
    }
  ]);

  const [aiInsights] = useState([
    {
      title: 'Mentorship Demand Analysis',
      insight: 'Technology mentorship requests have increased by 25% this month. Consider recruiting more tech mentors.',
      confidence: 92,
      type: 'recommendation'
    },
    {
      title: 'Engagement Pattern',
      insight: 'Users are most active on Tuesday and Wednesday evenings. Schedule events during these times for better attendance.',
      confidence: 87,
      type: 'insight'
    },
    {
      title: 'Geographic Expansion',
      insight: 'Strong interest from East Coast alumni. Consider organizing regional meetups in New York and Boston.',
      confidence: 78,
      type: 'opportunity'
    }
  ]);

  const getMetricIcon = (metric) => {
    switch (metric) {
      case 'users': return <Users className="w-6 h-6" />;
      case 'mentorship': return <MessageCircle className="w-6 h-6" />;
      case 'jobs': return <Briefcase className="w-6 h-6" />;
      case 'events': return <Calendar className="w-6 h-6" />;
      default: return <Activity className="w-6 h-6" />;
    }
  };

  const getMetricColor = (metric) => {
    switch (metric) {
      case 'users': return 'text-blue-600 bg-blue-100';
      case 'mentorship': return 'text-green-600 bg-green-100';
      case 'jobs': return 'text-purple-600 bg-purple-100';
      case 'events': return 'text-orange-600 bg-orange-100';
      default: return 'text-primary-600 bg-primary-100';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="glass-card">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold gradient-text mb-4">
              Analytics Dashboard
            </h1>
            <p className="text-gray-600">
              Comprehensive insights into alumni engagement and platform performance.
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="input-field w-auto"
            >
              <option value="1month">Last Month</option>
              <option value="3months">Last 3 Months</option>
              <option value="6months">Last 6 Months</option>
              <option value="1year">Last Year</option>
            </select>
          </div>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Users</p>
              <p className="text-2xl font-bold text-gray-900">{overviewStats.totalUsers.toLocaleString()}</p>
              <div className="flex items-center text-sm text-green-600 mt-1">
                <TrendingUp className="w-4 h-4 mr-1" />
                +12% from last month
              </div>
            </div>
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getMetricColor('users')}`}>
              {getMetricIcon('users')}
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Mentors</p>
              <p className="text-2xl font-bold text-gray-900">{overviewStats.activeMentors}</p>
              <div className="flex items-center text-sm text-green-600 mt-1">
                <TrendingUp className="w-4 h-4 mr-1" />
                +8% from last month
              </div>
            </div>
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getMetricColor('mentorship')}`}>
              {getMetricIcon('mentorship')}
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Mentorship Sessions</p>
              <p className="text-2xl font-bold text-gray-900">{overviewStats.mentorshipSessions}</p>
              <div className="flex items-center text-sm text-green-600 mt-1">
                <TrendingUp className="w-4 h-4 mr-1" />
                +15% from last month
              </div>
            </div>
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getMetricColor('mentorship')}`}>
              <MessageCircle className="w-6 h-6" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Job Postings</p>
              <p className="text-2xl font-bold text-gray-900">{overviewStats.jobPostings}</p>
              <div className="flex items-center text-sm text-green-600 mt-1">
                <TrendingUp className="w-4 h-4 mr-1" />
                +20% from last month
              </div>
            </div>
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getMetricColor('jobs')}`}>
              {getMetricIcon('jobs')}
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Events Hosted</p>
              <p className="text-2xl font-bold text-gray-900">{overviewStats.eventsHosted}</p>
              <div className="flex items-center text-sm text-green-600 mt-1">
                <TrendingUp className="w-4 h-4 mr-1" />
                +25% from last month
              </div>
            </div>
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getMetricColor('events')}`}>
              {getMetricIcon('events')}
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Engagement Rate</p>
              <p className="text-2xl font-bold text-gray-900">{overviewStats.engagementRate}%</p>
              <div className="flex items-center text-sm text-green-600 mt-1">
                <TrendingUp className="w-4 h-4 mr-1" />
                +3% from last month
              </div>
            </div>
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-primary-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            User Engagement Trend
          </h3>
          <Chart type="line" data={engagementData} height={300} />
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Mentorship Activity
          </h3>
          <Chart type="area" data={mentorshipData} height={300} />
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            User Growth
          </h3>
          <Chart type="bar" data={userGrowthData} height={250} />
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Popular Fields
          </h3>
          <Chart type="pie" data={popularFields} height={250} />
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Geographic Distribution
          </h3>
          <Chart type="pie" data={geographicData} height={250} />
        </Card>
      </div>

      {/* Top Mentors and AI Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Top Performing Mentors
          </h3>
          <div className="space-y-4">
            {topMentors.map((mentor, index) => (
              <div key={mentor.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">
                      {mentor.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{mentor.name}</p>
                    <p className="text-sm text-gray-600">{mentor.field}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">{mentor.sessions} sessions</p>
                  <div className="flex items-center">
                    <Award className="w-4 h-4 text-yellow-500 mr-1" />
                    <span className="text-sm text-gray-600">{mentor.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            AI-Powered Insights
          </h3>
          <div className="space-y-4">
            {aiInsights.map((insight, index) => (
              <div key={index} className="p-4 border border-gray-200 rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{insight.title}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    insight.type === 'recommendation' 
                      ? 'bg-blue-100 text-blue-700'
                      : insight.type === 'insight'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-purple-100 text-purple-700'
                  }`}>
                    {insight.confidence}% confidence
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{insight.insight}</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-primary-600 h-2 rounded-full" 
                    style={{ width: `${insight.confidence}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Recent Platform Activity
        </h3>
        <div className="space-y-4">
          {recentActivity.map((activity) => (
            <div key={activity.id} className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                activity.type === 'mentorship' 
                  ? 'bg-green-100 text-green-600'
                  : activity.type === 'job'
                  ? 'bg-blue-100 text-blue-600'
                  : activity.type === 'event'
                  ? 'bg-purple-100 text-purple-600'
                  : 'bg-orange-100 text-orange-600'
              }`}>
                {activity.type === 'mentorship' && <MessageCircle className="w-4 h-4" />}
                {activity.type === 'job' && <Briefcase className="w-4 h-4" />}
                {activity.type === 'event' && <Calendar className="w-4 h-4" />}
                {activity.type === 'user' && <Users className="w-4 h-4" />}
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">{activity.description}</p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-gray-500">{activity.timestamp}</span>
                  <span className="text-xs text-green-600 font-medium">{activity.impact}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default Analytics;
