import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import { Form, FormGroup, Label, Input, TextArea, Select, Button } from '../components/Form';
import { 
  Search, 
  Filter, 
  MessageCircle, 
  Star, 
  MapPin, 
  Briefcase,
  GraduationCap,
  Clock,
  User
} from 'lucide-react';

const Mentorship = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedField, setSelectedField] = useState('');
  const [selectedExperience, setSelectedExperience] = useState('');
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [selectedMentor, setSelectedMentor] = useState(null);

  const [mentors, setMentors] = useState([
    {
      id: 1,
      name: 'Sarah Johnson',
      title: 'Senior Software Engineer',
      company: 'Google',
      field: 'Technology',
      experience: '8 years',
      location: 'Mountain View, CA',
      rating: 4.9,
      reviews: 24,
      bio: 'Passionate about helping students break into tech. Specialized in full-stack development and system design.',
      skills: ['React', 'Node.js', 'Python', 'AWS', 'System Design'],
      availability: 'Available',
      avatar: 'SJ'
    },
    {
      id: 2,
      name: 'Michael Chen',
      title: 'Product Manager',
      company: 'Microsoft',
      field: 'Product Management',
      experience: '6 years',
      location: 'Seattle, WA',
      rating: 4.8,
      reviews: 18,
      bio: 'Experienced PM with a focus on user experience and data-driven decision making.',
      skills: ['Product Strategy', 'User Research', 'Analytics', 'Agile', 'Leadership'],
      availability: 'Available',
      avatar: 'MC'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      title: 'Data Scientist',
      company: 'Netflix',
      field: 'Data Science',
      experience: '5 years',
      location: 'Los Gatos, CA',
      rating: 4.9,
      reviews: 31,
      bio: 'Data science enthusiast helping students understand ML and AI concepts.',
      skills: ['Python', 'Machine Learning', 'Statistics', 'SQL', 'TensorFlow'],
      availability: 'Limited',
      avatar: 'ER'
    },
    {
      id: 4,
      name: 'David Kim',
      title: 'Investment Banker',
      company: 'Goldman Sachs',
      field: 'Finance',
      experience: '10 years',
      location: 'New York, NY',
      rating: 4.7,
      reviews: 15,
      bio: 'Finance professional with expertise in investment banking and corporate finance.',
      skills: ['Financial Modeling', 'Valuation', 'M&A', 'Excel', 'PowerPoint'],
      availability: 'Available',
      avatar: 'DK'
    }
  ]);

  const [mentorshipRequests, setMentorshipRequests] = useState([
    {
      id: 1,
      mentorName: 'Sarah Johnson',
      studentName: 'Alex Thompson',
      status: 'Pending',
      message: 'Looking for guidance on transitioning from frontend to full-stack development.',
      date: '2024-02-10',
      field: 'Technology'
    },
    {
      id: 2,
      mentorName: 'Michael Chen',
      studentName: 'Jessica Lee',
      status: 'Approved',
      message: 'Interested in learning about product management career paths.',
      date: '2024-02-08',
      field: 'Product Management'
    },
    {
      id: 3,
      mentorName: 'Emily Rodriguez',
      studentName: 'Ryan Park',
      status: 'In Progress',
      message: 'Need help with machine learning project for final year thesis.',
      date: '2024-02-05',
      field: 'Data Science'
    }
  ]);

  const [requestForm, setRequestForm] = useState({
    mentorId: '',
    message: '',
    goals: '',
    timeline: '',
    preferredMeeting: 'online'
  });

  const filteredMentors = mentors.filter(mentor => {
    const matchesSearch = mentor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         mentor.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         mentor.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesField = !selectedField || mentor.field === selectedField;
    const matchesExperience = !selectedExperience || mentor.experience === selectedExperience;
    
    return matchesSearch && matchesField && matchesExperience;
  });

  const handleRequestSubmit = (e) => {
    e.preventDefault();
    // Handle mentorship request submission
    console.log('Mentorship request:', requestForm);
    setShowRequestForm(false);
    setRequestForm({
      mentorId: '',
      message: '',
      goals: '',
      timeline: '',
      preferredMeeting: 'online'
    });
  };

  const fields = ['Technology', 'Product Management', 'Data Science', 'Finance', 'Marketing', 'Design'];
  const experienceLevels = ['2-3 years', '4-5 years', '6-8 years', '9+ years'];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="glass-card">
        <h1 className="text-3xl font-bold gradient-text mb-4">
          Mentorship Program
        </h1>
        <p className="text-gray-600">
          Connect with experienced alumni for career guidance and professional development.
        </p>
      </div>

      {/* Search and Filters */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search mentors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Select
            value={selectedField}
            onChange={(e) => setSelectedField(e.target.value)}
          >
            <option value="">All Fields</option>
            {fields.map(field => (
              <option key={field} value={field}>{field}</option>
            ))}
          </Select>

          <Select
            value={selectedExperience}
            onChange={(e) => setSelectedExperience(e.target.value)}
          >
            <option value="">All Experience</option>
            {experienceLevels.map(level => (
              <option key={level} value={level}>{level}</option>
            ))}
          </Select>

          <Button variant="secondary" className="flex items-center justify-center">
            <Filter className="w-4 h-4 mr-2" />
            More Filters
          </Button>
        </div>
      </Card>

      {/* Mentors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMentors.map((mentor) => (
          <Card key={mentor.id}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">
                    {mentor.avatar}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{mentor.name}</h3>
                  <p className="text-sm text-gray-600">{mentor.title}</p>
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="text-sm font-medium">{mentor.rating}</span>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center text-sm text-gray-600">
                <Briefcase className="w-4 h-4 mr-2" />
                {mentor.company}
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <MapPin className="w-4 h-4 mr-2" />
                {mentor.location}
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <GraduationCap className="w-4 h-4 mr-2" />
                {mentor.experience} experience
              </div>
            </div>

            <p className="text-sm text-gray-700 mb-4">{mentor.bio}</p>

            <div className="mb-4">
              <div className="flex flex-wrap gap-1">
                {mentor.skills.slice(0, 3).map((skill, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full"
                  >
                    {skill}
                  </span>
                ))}
                {mentor.skills.length > 3 && (
                  <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                    +{mentor.skills.length - 3} more
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                mentor.availability === 'Available' 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-yellow-100 text-yellow-700'
              }`}>
                {mentor.availability}
              </span>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setSelectedMentor(mentor);
                  setRequestForm({ ...requestForm, mentorId: mentor.id });
                  setShowRequestForm(true);
                }}
              >
                Request Mentorship
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* My Mentorship Requests */}
      <Card>
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          My Mentorship Requests
        </h2>
        <div className="space-y-4">
          {mentorshipRequests.map((request) => (
            <div key={request.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="font-medium text-gray-900">
                      {request.mentorName}
                    </h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      request.status === 'Approved' 
                        ? 'bg-green-100 text-green-700'
                        : request.status === 'In Progress'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {request.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{request.message}</p>
                  <div className="flex items-center text-xs text-gray-500">
                    <Clock className="w-3 h-3 mr-1" />
                    Requested on {request.date}
                  </div>
                </div>
                {request.status === 'Approved' && (
                  <Button variant="primary" size="sm">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Start Chat
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Mentorship Request Modal */}
      {showRequestForm && selectedMentor && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">
                  Request Mentorship from {selectedMentor.name}
                </h2>
                <button
                  onClick={() => setShowRequestForm(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>

              <Form onSubmit={handleRequestSubmit}>
                <FormGroup>
                  <Label htmlFor="message" required>
                    Why are you interested in mentorship?
                  </Label>
                  <TextArea
                    id="message"
                    name="message"
                    placeholder="Tell the mentor about your background and what you hope to achieve..."
                    value={requestForm.message}
                    onChange={(e) => setRequestForm({ ...requestForm, message: e.target.value })}
                    required
                    rows={4}
                  />
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="goals" required>
                    What are your specific goals?
                  </Label>
                  <TextArea
                    id="goals"
                    name="goals"
                    placeholder="e.g., Learn React, prepare for technical interviews, understand product management..."
                    value={requestForm.goals}
                    onChange={(e) => setRequestForm({ ...requestForm, goals: e.target.value })}
                    required
                    rows={3}
                  />
                </FormGroup>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormGroup>
                    <Label htmlFor="timeline" required>
                      Preferred Timeline
                    </Label>
                    <Select
                      id="timeline"
                      name="timeline"
                      value={requestForm.timeline}
                      onChange={(e) => setRequestForm({ ...requestForm, timeline: e.target.value })}
                      required
                    >
                      <option value="">Select timeline</option>
                      <option value="1-2 weeks">1-2 weeks</option>
                      <option value="1 month">1 month</option>
                      <option value="2-3 months">2-3 months</option>
                      <option value="6+ months">6+ months</option>
                    </Select>
                  </FormGroup>

                  <FormGroup>
                    <Label htmlFor="preferredMeeting" required>
                      Preferred Meeting Format
                    </Label>
                    <Select
                      id="preferredMeeting"
                      name="preferredMeeting"
                      value={requestForm.preferredMeeting}
                      onChange={(e) => setRequestForm({ ...requestForm, preferredMeeting: e.target.value })}
                      required
                    >
                      <option value="online">Online (Video Call)</option>
                      <option value="in-person">In-Person</option>
                      <option value="both">Both</option>
                    </Select>
                  </FormGroup>
                </div>

                <div className="flex justify-end space-x-4 pt-4">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => setShowRequestForm(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" variant="primary">
                    Send Request
                  </Button>
                </div>
              </Form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Mentorship;
