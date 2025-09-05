import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Card from '../components/Card';
import Chart from '../components/Chart';
import { 
  Users, 
  Briefcase, 
  Calendar, 
  TrendingUp, 
  MessageCircle, 
  Star,
  Clock,
  MapPin
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalAlumni: 1250,
    activeMentors: 89,
    jobPostings: 24,
    upcomingEvents: 6
  });

  const [recentActivity, setRecentActivity] = useState([
    {
      id: 1,
      type: 'mentorship',
      title: 'New mentorship request from Sarah Chen',
      time: '2 hours ago',
      avatar: 'SC'
    },
    {
      id: 2,
      type: 'job',
      title: 'Google posted a new Software Engineer position',
      time: '4 hours ago',
      avatar: 'G'
    },
    {
      id: 3,
      type: 'event',
      title: 'Alumni Networking Event - RSVP deadline approaching',
      time: '1 day ago',
      avatar: 'E'
    },
    {
      id: 4,
      type: 'mentorship',
      title: 'John Smith completed mentorship session',
      time: '2 days ago',
      avatar: 'JS'
    }
  ]);

  const [mentorshipData] = useState([
    { name: 'Jan', value: 12 },
    { name: 'Feb', value: 19 },
    { name: 'Mar', value: 15 },
    { name: 'Apr', value: 25 },
    { name: 'May', value: 22 },
    { name: 'Jun', value: 30 }
  ]);

  const [engagementData] = useState([
    { name: 'Alumni', value: 45 },
    { name: 'Students', value: 30 },
    { name: 'Faculty', value: 15 },
    { name: 'Others', value: 10 }
  ]);

  const upcomingEvents = [
    {
      id: 1,
      title: 'Tech Alumni Meetup',
      date: '2024-02-15',
      time: '6:00 PM',
      location: 'San Francisco, CA',
      attendees: 45
    },
    {
      id: 2,
      title: 'Career Development Workshop',
      date: '2024-02-20',
      time: '2:00 PM',
      location: 'Online',
      attendees: 120
    },
    {
      id: 3,
      title: 'Alumni Golf Tournament',
      date: '2024-02-25',
      time: '9:00 AM',
      location: 'Pebble Beach, CA',
      attendees: 32
    }
  ];

  const recentJobs = [
    {
      id: 1,
      title: 'Senior Software Engineer',
      company: 'Google',
      location: 'Mountain View, CA',
      type: 'Full-time',
      posted: '2 days ago'
    },
    {
      id: 2,
      title: 'Product Manager',
      company: 'Microsoft',
      location: 'Seattle, WA',
      type: 'Full-time',
      posted: '3 days ago'
    },
    {
      id: 3,
      title: 'Data Scientist',
      company: 'Netflix',
      location: 'Los Gatos, CA',
      type: 'Full-time',
      posted: '5 days ago'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="glass-card">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold gradient-text">
              Welcome back, {user?.name}!
            </h1>
            <p className="text-gray-600 mt-2">
              Here's what's happening in your alumni network today.
            </p>
          </div>
          <div className="hidden md:block">
            <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">
                {user?.name?.charAt(0)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Alumni</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalAlumni.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-primary-600" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Mentors</p>
              <p className="text-2xl font-bold text-gray-900">{stats.activeMentors}</p>
            </div>
            <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-secondary-600" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Job Postings</p>
              <p className="text-2xl font-bold text-gray-900">{stats.jobPostings}</p>
            </div>
            <div className="w-12 h-12 bg-accent-sage/20 rounded-lg flex items-center justify-center">
              <Briefcase className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Upcoming Events</p>
              <p className="text-2xl font-bold text-gray-900">{stats.upcomingEvents}</p>
            </div>
            <div className="w-12 h-12 bg-accent-coral/20 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Mentorship Activity Chart */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Mentorship Activity
          </h3>
          <Chart type="line" data={mentorshipData} height={250} />
        </Card>

        {/* User Engagement */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            User Engagement
          </h3>
          <Chart type="pie" data={engagementData} height={250} />
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Recent Activity
          </h3>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-medium text-primary-600">
                    {activity.avatar}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900">{activity.title}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Upcoming Events */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Upcoming Events
          </h3>
          <div className="space-y-4">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="border-l-4 border-primary-500 pl-4">
                <h4 className="text-sm font-medium text-gray-900">{event.title}</h4>
                <div className="flex items-center text-xs text-gray-500 mt-1">
                  <Clock className="w-3 h-3 mr-1" />
                  {event.date} at {event.time}
                </div>
                <div className="flex items-center text-xs text-gray-500 mt-1">
                  <MapPin className="w-3 h-3 mr-1" />
                  {event.location}
                </div>
                <div className="text-xs text-primary-600 mt-1">
                  {event.attendees} attendees
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Job Postings */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Recent Job Postings
          </h3>
          <div className="space-y-4">
            {recentJobs.map((job) => (
              <div key={job.id} className="border-l-4 border-secondary-500 pl-4">
                <h4 className="text-sm font-medium text-gray-900">{job.title}</h4>
                <p className="text-xs text-gray-600">{job.company}</p>
                <div className="flex items-center text-xs text-gray-500 mt-1">
                  <MapPin className="w-3 h-3 mr-1" />
                  {job.location}
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs bg-secondary-100 text-secondary-700 px-2 py-1 rounded">
                    {job.type}
                  </span>
                  <span className="text-xs text-gray-500">{job.posted}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
