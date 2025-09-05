import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import { Form, FormGroup, Label, Input, TextArea, Select, Button } from '../components/Form';
import { 
  Search, 
  Filter, 
  MapPin, 
  Calendar, 
  Clock, 
  Users,
  ExternalLink,
  Bookmark,
  Share2,
  Plus
} from 'lucide-react';

const Events = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [showEventForm, setShowEventForm] = useState(false);

  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Tech Alumni Meetup 2024',
      description: 'Join us for an evening of networking, tech talks, and career discussions with fellow alumni in the technology sector.',
      type: 'Networking',
      date: '2024-02-15',
      time: '6:00 PM - 9:00 PM',
      location: 'Google Campus, Mountain View, CA',
      capacity: 100,
      registered: 45,
      price: 'Free',
      organizer: 'Sarah Johnson',
      image: '/api/placeholder/400/200',
      isBookmarked: false,
      isRegistered: false,
      tags: ['Technology', 'Networking', 'Career']
    },
    {
      id: 2,
      title: 'Career Development Workshop',
      description: 'Learn essential skills for career advancement including resume building, interview preparation, and professional networking.',
      type: 'Workshop',
      date: '2024-02-20',
      time: '2:00 PM - 5:00 PM',
      location: 'Online (Zoom)',
      capacity: 200,
      registered: 120,
      price: 'Free',
      organizer: 'Michael Chen',
      image: '/api/placeholder/400/200',
      isBookmarked: true,
      isRegistered: true,
      tags: ['Career', 'Development', 'Skills']
    },
    {
      id: 3,
      title: 'Alumni Golf Tournament',
      description: 'Annual golf tournament bringing together alumni for a day of friendly competition and networking on the beautiful Pebble Beach course.',
      type: 'Sports',
      date: '2024-02-25',
      time: '9:00 AM - 4:00 PM',
      location: 'Pebble Beach Golf Links, Pebble Beach, CA',
      capacity: 50,
      registered: 32,
      price: '$150',
      organizer: 'David Kim',
      image: '/api/placeholder/400/200',
      isBookmarked: false,
      isRegistered: false,
      tags: ['Sports', 'Networking', 'Recreation']
    },
    {
      id: 4,
      title: 'Women in Tech Panel Discussion',
      description: 'Inspiring panel discussion featuring successful women alumni sharing their experiences and insights in the technology industry.',
      type: 'Panel',
      date: '2024-03-01',
      time: '7:00 PM - 9:00 PM',
      location: 'Microsoft Campus, Seattle, WA',
      capacity: 150,
      registered: 89,
      price: 'Free',
      organizer: 'Emily Rodriguez',
      image: '/api/placeholder/400/200',
      isBookmarked: true,
      isRegistered: false,
      tags: ['Technology', 'Women', 'Diversity']
    },
    {
      id: 5,
      title: 'Startup Pitch Competition',
      description: 'Watch alumni entrepreneurs pitch their innovative startup ideas to a panel of investors and industry experts.',
      type: 'Competition',
      date: '2024-03-10',
      time: '1:00 PM - 6:00 PM',
      location: 'Stanford University, Palo Alto, CA',
      capacity: 300,
      registered: 156,
      price: '$25',
      organizer: 'Alex Thompson',
      image: '/api/placeholder/400/200',
      isBookmarked: false,
      isRegistered: false,
      tags: ['Entrepreneurship', 'Innovation', 'Investment']
    },
    {
      id: 6,
      title: 'Alumni Reunion Dinner',
      description: 'Annual reunion dinner celebrating the graduating class of 2014. Join us for an evening of memories, food, and reconnecting with old friends.',
      type: 'Reunion',
      date: '2024-03-15',
      time: '6:30 PM - 10:00 PM',
      location: 'The Ritz-Carlton, San Francisco, CA',
      capacity: 80,
      registered: 67,
      price: '$75',
      organizer: 'Lisa Wang',
      image: '/api/placeholder/400/200',
      isBookmarked: false,
      isRegistered: true,
      tags: ['Reunion', 'Class of 2014', 'Social']
    }
  ]);

  const [eventForm, setEventForm] = useState({
    title: '',
    description: '',
    type: '',
    date: '',
    time: '',
    location: '',
    capacity: '',
    price: '',
    tags: ''
  });

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = !selectedType || event.type === selectedType;
    const matchesLocation = !selectedLocation || event.location.toLowerCase().includes(selectedLocation.toLowerCase());
    
    return matchesSearch && matchesType && matchesLocation;
  });

  const handleBookmark = (eventId) => {
    setEvents(events.map(event => 
      event.id === eventId 
        ? { ...event, isBookmarked: !event.isBookmarked }
        : event
    ));
  };

  const handleRegister = (eventId) => {
    setEvents(events.map(event => 
      event.id === eventId 
        ? { ...event, isRegistered: !event.isRegistered, registered: event.isRegistered ? event.registered - 1 : event.registered + 1 }
        : event
    ));
  };

  const handleEventSubmit = (e) => {
    e.preventDefault();
    // Handle event creation submission
    console.log('Event creation:', eventForm);
    setShowEventForm(false);
    setEventForm({
      title: '',
      description: '',
      type: '',
      date: '',
      time: '',
      location: '',
      capacity: '',
      price: '',
      tags: ''
    });
  };

  const eventTypes = ['Networking', 'Workshop', 'Panel', 'Sports', 'Competition', 'Reunion', 'Conference', 'Social'];
  const locations = ['Mountain View, CA', 'Seattle, WA', 'Palo Alto, CA', 'San Francisco, CA', 'Online', 'New York, NY'];

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="glass-card">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold gradient-text mb-4">
              Alumni Events
            </h1>
            <p className="text-gray-600">
              Discover and join events organized by alumni and the university community.
            </p>
          </div>
          <Button
            variant="primary"
            onClick={() => setShowEventForm(true)}
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Event
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            <option value="">All Types</option>
            {eventTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </Select>

          <Select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
          >
            <option value="">All Locations</option>
            {locations.map(location => (
              <option key={location} value={location}>{location}</option>
            ))}
          </Select>

          <Button variant="secondary" className="flex items-center justify-center">
            <Filter className="w-4 h-4 mr-2" />
            More Filters
          </Button>
        </div>
      </Card>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.map((event) => (
          <Card key={event.id}>
            <div className="relative">
              {/* Event Image */}
              <div className="w-full h-48 bg-gradient-primary rounded-lg mb-4 flex items-center justify-center">
                <Calendar className="w-12 h-12 text-white" />
              </div>

              {/* Bookmark Button */}
              <button
                onClick={() => handleBookmark(event.id)}
                className={`absolute top-4 right-4 p-2 rounded-full transition-colors ${
                  event.isBookmarked 
                    ? 'text-yellow-500 bg-yellow-50' 
                    : 'text-white bg-black bg-opacity-20 hover:bg-opacity-30'
                }`}
              >
                <Bookmark className={`w-5 h-5 ${event.isBookmarked ? 'fill-current' : ''}`} />
              </button>

              {/* Event Type Badge */}
              <div className="absolute top-4 left-4">
                <span className="px-2 py-1 bg-white bg-opacity-90 text-gray-700 text-xs font-medium rounded-full">
                  {event.type}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
                {event.title}
              </h3>

              <p className="text-sm text-gray-600 line-clamp-3">
                {event.description}
              </p>

              <div className="space-y-2">
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="w-4 h-4 mr-2" />
                  {formatDate(event.date)}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Clock className="w-4 h-4 mr-2" />
                  {event.time}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="w-4 h-4 mr-2" />
                  {event.location}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Users className="w-4 h-4 mr-2" />
                  {event.registered}/{event.capacity} registered
                </div>
              </div>

              <div className="flex flex-wrap gap-1">
                {event.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4">
                <div className="text-lg font-semibold text-gray-900">
                  {event.price}
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="secondary"
                    size="sm"
                  >
                    View Details
                  </Button>
                  <Button
                    variant={event.isRegistered ? "secondary" : "primary"}
                    size="sm"
                    onClick={() => handleRegister(event.id)}
                  >
                    {event.isRegistered ? 'Registered' : 'Register'}
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Event Creation Modal */}
      {showEventForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">
                  Create New Event
                </h2>
                <button
                  onClick={() => setShowEventForm(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>

              <Form onSubmit={handleEventSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormGroup>
                    <Label htmlFor="title" required>
                      Event Title
                    </Label>
                    <Input
                      type="text"
                      id="title"
                      name="title"
                      placeholder="e.g., Tech Alumni Meetup 2024"
                      value={eventForm.title}
                      onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                      required
                    />
                  </FormGroup>

                  <FormGroup>
                    <Label htmlFor="type" required>
                      Event Type
                    </Label>
                    <Select
                      id="type"
                      name="type"
                      value={eventForm.type}
                      onChange={(e) => setEventForm({ ...eventForm, type: e.target.value })}
                      required
                    >
                      <option value="">Select event type</option>
                      {eventTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </Select>
                  </FormGroup>

                  <FormGroup>
                    <Label htmlFor="date" required>
                      Event Date
                    </Label>
                    <Input
                      type="date"
                      id="date"
                      name="date"
                      value={eventForm.date}
                      onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
                      required
                    />
                  </FormGroup>

                  <FormGroup>
                    <Label htmlFor="time" required>
                      Event Time
                    </Label>
                    <Input
                      type="text"
                      id="time"
                      name="time"
                      placeholder="e.g., 6:00 PM - 9:00 PM"
                      value={eventForm.time}
                      onChange={(e) => setEventForm({ ...eventForm, time: e.target.value })}
                      required
                    />
                  </FormGroup>

                  <FormGroup>
                    <Label htmlFor="location" required>
                      Location
                    </Label>
                    <Input
                      type="text"
                      id="location"
                      name="location"
                      placeholder="e.g., Google Campus, Mountain View, CA"
                      value={eventForm.location}
                      onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })}
                      required
                    />
                  </FormGroup>

                  <FormGroup>
                    <Label htmlFor="capacity" required>
                      Capacity
                    </Label>
                    <Input
                      type="number"
                      id="capacity"
                      name="capacity"
                      placeholder="e.g., 100"
                      value={eventForm.capacity}
                      onChange={(e) => setEventForm({ ...eventForm, capacity: e.target.value })}
                      required
                    />
                  </FormGroup>

                  <FormGroup>
                    <Label htmlFor="price">
                      Price
                    </Label>
                    <Input
                      type="text"
                      id="price"
                      name="price"
                      placeholder="e.g., Free or $25"
                      value={eventForm.price}
                      onChange={(e) => setEventForm({ ...eventForm, price: e.target.value })}
                    />
                  </FormGroup>

                  <FormGroup>
                    <Label htmlFor="tags">
                      Tags (comma-separated)
                    </Label>
                    <Input
                      type="text"
                      id="tags"
                      name="tags"
                      placeholder="e.g., Technology, Networking, Career"
                      value={eventForm.tags}
                      onChange={(e) => setEventForm({ ...eventForm, tags: e.target.value })}
                    />
                  </FormGroup>
                </div>

                <FormGroup>
                  <Label htmlFor="description" required>
                    Event Description
                  </Label>
                  <TextArea
                    id="description"
                    name="description"
                    placeholder="Describe your event, what attendees can expect, and any special requirements..."
                    value={eventForm.description}
                    onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                    required
                    rows={6}
                  />
                </FormGroup>

                <div className="flex justify-end space-x-4 pt-4">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => setShowEventForm(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" variant="primary">
                    Create Event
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

export default Events;
