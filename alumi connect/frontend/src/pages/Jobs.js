import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import { Form, FormGroup, Label, Input, Select, Button } from '../components/Form';
import { 
  Search, 
  Filter, 
  MapPin, 
  Briefcase, 
  Clock, 
  Building,
  DollarSign,
  ExternalLink,
  Bookmark,
  Share2
} from 'lucide-react';

const Jobs = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedExperience, setSelectedExperience] = useState('');
  const [showJobForm, setShowJobForm] = useState(false);

  const [jobs, setJobs] = useState([
    {
      id: 1,
      title: 'Senior Software Engineer',
      company: 'Google',
      location: 'Mountain View, CA',
      type: 'Full-time',
      experience: '5+ years',
      salary: '$150,000 - $200,000',
      posted: '2 days ago',
      description: 'We are looking for a Senior Software Engineer to join our team...',
      requirements: ['Bachelor\'s degree in Computer Science', '5+ years of software development experience', 'Experience with React, Node.js', 'Strong problem-solving skills'],
      benefits: ['Health insurance', '401(k) matching', 'Flexible work hours', 'Professional development budget'],
      postedBy: 'Sarah Johnson',
      isBookmarked: false
    },
    {
      id: 2,
      title: 'Product Manager',
      company: 'Microsoft',
      location: 'Seattle, WA',
      type: 'Full-time',
      experience: '3+ years',
      salary: '$120,000 - $160,000',
      posted: '3 days ago',
      description: 'Join our product team to drive innovation and user experience...',
      requirements: ['MBA or equivalent experience', '3+ years in product management', 'Experience with agile methodologies', 'Strong analytical skills'],
      benefits: ['Comprehensive health coverage', 'Stock options', 'Remote work options', 'Learning and development'],
      postedBy: 'Michael Chen',
      isBookmarked: true
    },
    {
      id: 3,
      title: 'Data Scientist',
      company: 'Netflix',
      location: 'Los Gatos, CA',
      type: 'Full-time',
      experience: '4+ years',
      salary: '$130,000 - $180,000',
      posted: '5 days ago',
      description: 'Help us build the future of entertainment through data science...',
      requirements: ['PhD or Master\'s in Data Science', '4+ years of ML experience', 'Python, R, SQL proficiency', 'Experience with big data tools'],
      benefits: ['Unlimited vacation', 'Stock options', 'Free Netflix subscription', 'Gym membership'],
      postedBy: 'Emily Rodriguez',
      isBookmarked: false
    },
    {
      id: 4,
      title: 'UX Designer',
      company: 'Apple',
      location: 'Cupertino, CA',
      type: 'Full-time',
      experience: '3+ years',
      salary: '$110,000 - $150,000',
      posted: '1 week ago',
      description: 'Design intuitive and beautiful user experiences for our products...',
      requirements: ['Bachelor\'s in Design or related field', '3+ years UX design experience', 'Proficiency in Figma, Sketch', 'Portfolio demonstrating design skills'],
      benefits: ['Health and dental insurance', 'Employee stock purchase plan', 'Design conference attendance', 'Flexible schedule'],
      postedBy: 'David Kim',
      isBookmarked: false
    },
    {
      id: 5,
      title: 'Marketing Manager',
      company: 'Tesla',
      location: 'Palo Alto, CA',
      type: 'Full-time',
      experience: '4+ years',
      salary: '$100,000 - $140,000',
      posted: '1 week ago',
      description: 'Drive marketing initiatives for sustainable transportation...',
      requirements: ['Bachelor\'s in Marketing or related field', '4+ years marketing experience', 'Digital marketing expertise', 'Analytics and reporting skills'],
      benefits: ['Health insurance', 'Stock options', 'Electric vehicle discount', 'Professional development'],
      postedBy: 'Lisa Wang',
      isBookmarked: true
    },
    {
      id: 6,
      title: 'DevOps Engineer',
      company: 'Amazon',
      location: 'Seattle, WA',
      type: 'Full-time',
      experience: '3+ years',
      salary: '$125,000 - $170,000',
      posted: '2 weeks ago',
      description: 'Build and maintain scalable cloud infrastructure...',
      requirements: ['Bachelor\'s in Computer Science', '3+ years DevOps experience', 'AWS, Docker, Kubernetes', 'Infrastructure as Code'],
      benefits: ['Health insurance', '401(k) matching', 'Relocation assistance', 'Career development'],
      postedBy: 'Alex Thompson',
      isBookmarked: false
    }
  ]);

  const [jobForm, setJobForm] = useState({
    title: '',
    company: '',
    location: '',
    type: '',
    experience: '',
    salary: '',
    description: '',
    requirements: '',
    benefits: ''
  });

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = !selectedLocation || job.location.includes(selectedLocation);
    const matchesType = !selectedType || job.type === selectedType;
    const matchesExperience = !selectedExperience || job.experience === selectedExperience;
    
    return matchesSearch && matchesLocation && matchesType && matchesExperience;
  });

  const handleBookmark = (jobId) => {
    setJobs(jobs.map(job => 
      job.id === jobId 
        ? { ...job, isBookmarked: !job.isBookmarked }
        : job
    ));
  };

  const handleJobSubmit = (e) => {
    e.preventDefault();
    // Handle job posting submission
    console.log('Job posting:', jobForm);
    setShowJobForm(false);
    setJobForm({
      title: '',
      company: '',
      location: '',
      type: '',
      experience: '',
      salary: '',
      description: '',
      requirements: '',
      benefits: ''
    });
  };

  const locations = ['Mountain View, CA', 'Seattle, WA', 'Los Gatos, CA', 'Cupertino, CA', 'Palo Alto, CA', 'New York, NY'];
  const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Internship'];
  const experienceLevels = ['Entry Level', '1-2 years', '3+ years', '5+ years', 'Senior Level'];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="glass-card">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold gradient-text mb-4">
              Job Opportunities
            </h1>
            <p className="text-gray-600">
              Discover career opportunities posted by alumni and partner companies.
            </p>
          </div>
          <Button
            variant="primary"
            onClick={() => setShowJobForm(true)}
          >
            Post a Job
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search jobs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
          >
            <option value="">All Locations</option>
            {locations.map(location => (
              <option key={location} value={location}>{location}</option>
            ))}
          </Select>

          <Select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            <option value="">All Types</option>
            {jobTypes.map(type => (
              <option key={type} value={type}>{type}</option>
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

      {/* Jobs List */}
      <div className="space-y-6">
        {filteredJobs.map((job) => (
          <Card key={job.id}>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-lg">
                      {job.company.charAt(0)}
                    </span>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-1">
                          {job.title}
                        </h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                          <div className="flex items-center">
                            <Building className="w-4 h-4 mr-1" />
                            {job.company}
                          </div>
                          <div className="flex items-center">
                            <MapPin className="w-4 h-4 mr-1" />
                            {job.location}
                          </div>
                          <div className="flex items-center">
                            <Briefcase className="w-4 h-4 mr-1" />
                            {job.type}
                          </div>
                          <div className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            {job.experience}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleBookmark(job.id)}
                          className={`p-2 rounded-lg transition-colors ${
                            job.isBookmarked 
                              ? 'text-yellow-500 bg-yellow-50' 
                              : 'text-gray-400 hover:text-yellow-500 hover:bg-yellow-50'
                          }`}
                        >
                          <Bookmark className={`w-5 h-5 ${job.isBookmarked ? 'fill-current' : ''}`} />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-50">
                          <Share2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    <p className="text-gray-700 mb-4 line-clamp-2">
                      {job.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm">
                        <div className="flex items-center text-green-600">
                          <DollarSign className="w-4 h-4 mr-1" />
                          {job.salary}
                        </div>
                        <div className="text-gray-500">
                          Posted {job.posted} by {job.postedBy}
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Button variant="secondary" size="sm">
                          View Details
                        </Button>
                        <Button variant="primary" size="sm">
                          Apply Now
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Job Posting Modal */}
      {showJobForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">
                  Post a Job Opportunity
                </h2>
                <button
                  onClick={() => setShowJobForm(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>

              <Form onSubmit={handleJobSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormGroup>
                    <Label htmlFor="title" required>
                      Job Title
                    </Label>
                    <Input
                      type="text"
                      id="title"
                      name="title"
                      placeholder="e.g., Senior Software Engineer"
                      value={jobForm.title}
                      onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
                      required
                    />
                  </FormGroup>

                  <FormGroup>
                    <Label htmlFor="company" required>
                      Company Name
                    </Label>
                    <Input
                      type="text"
                      id="company"
                      name="company"
                      placeholder="e.g., Google"
                      value={jobForm.company}
                      onChange={(e) => setJobForm({ ...jobForm, company: e.target.value })}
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
                      placeholder="e.g., Mountain View, CA"
                      value={jobForm.location}
                      onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })}
                      required
                    />
                  </FormGroup>

                  <FormGroup>
                    <Label htmlFor="type" required>
                      Job Type
                    </Label>
                    <Select
                      id="type"
                      name="type"
                      value={jobForm.type}
                      onChange={(e) => setJobForm({ ...jobForm, type: e.target.value })}
                      required
                    >
                      <option value="">Select job type</option>
                      {jobTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </Select>
                  </FormGroup>

                  <FormGroup>
                    <Label htmlFor="experience" required>
                      Experience Level
                    </Label>
                    <Select
                      id="experience"
                      name="experience"
                      value={jobForm.experience}
                      onChange={(e) => setJobForm({ ...jobForm, experience: e.target.value })}
                      required
                    >
                      <option value="">Select experience level</option>
                      {experienceLevels.map(level => (
                        <option key={level} value={level}>{level}</option>
                      ))}
                    </Select>
                  </FormGroup>

                  <FormGroup>
                    <Label htmlFor="salary">
                      Salary Range
                    </Label>
                    <Input
                      type="text"
                      id="salary"
                      name="salary"
                      placeholder="e.g., $100,000 - $150,000"
                      value={jobForm.salary}
                      onChange={(e) => setJobForm({ ...jobForm, salary: e.target.value })}
                    />
                  </FormGroup>
                </div>

                <FormGroup>
                  <Label htmlFor="description" required>
                    Job Description
                  </Label>
                  <textarea
                    id="description"
                    name="description"
                    placeholder="Describe the role, responsibilities, and what makes this opportunity special..."
                    value={jobForm.description}
                    onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })}
                    required
                    rows={6}
                    className="input-field resize-none"
                  />
                </FormGroup>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormGroup>
                    <Label htmlFor="requirements">
                      Requirements
                    </Label>
                    <textarea
                      id="requirements"
                      name="requirements"
                      placeholder="List the key requirements and qualifications..."
                      value={jobForm.requirements}
                      onChange={(e) => setJobForm({ ...jobForm, requirements: e.target.value })}
                      rows={4}
                      className="input-field resize-none"
                    />
                  </FormGroup>

                  <FormGroup>
                    <Label htmlFor="benefits">
                      Benefits & Perks
                    </Label>
                    <textarea
                      id="benefits"
                      name="benefits"
                      placeholder="List the benefits and perks offered..."
                      value={jobForm.benefits}
                      onChange={(e) => setJobForm({ ...jobForm, benefits: e.target.value })}
                      rows={4}
                      className="input-field resize-none"
                    />
                  </FormGroup>
                </div>

                <div className="flex justify-end space-x-4 pt-4">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => setShowJobForm(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" variant="primary">
                    Post Job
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

export default Jobs;
