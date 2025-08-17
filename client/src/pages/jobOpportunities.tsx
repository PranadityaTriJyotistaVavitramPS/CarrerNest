import React, { useState } from 'react';
import { Search, MapPin, Building, Clock, DollarSign, Users, Filter, Briefcase, Upload, X } from 'lucide-react';
import '../styles/JobOpportunities.css';

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Remote' | 'Hybrid';
  salary: string;
  category: string;
  description: string;
  requirements: string[];
  benefits: string[];
  postedDate: string;
  deadline: string;
  applicants: number;
  isUrgent: boolean;
  companyLogo?: string;
}

const JobOpportunities: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [isApplicationModalOpen, setIsApplicationModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [coverLetter, setCoverLetter] = useState('');

  const jobCategories = [
    'All',
    'Technology & Software Development',
    'Marketing & Digital Media',
    'Finance & Accounting',
    'Healthcare & Medical',
    'Education & Training',
    'Sales & Business Development',
    'Human Resources',
    'Design & Creative Arts',
    'Engineering & Manufacturing',
    'Consulting & Strategy',
    'Data Science & Analytics',
    'Customer Service & Support'
  ];

  const jobTypes = ['All', 'Full-time', 'Part-time', 'Contract', 'Remote', 'Hybrid'];
  const locations = ['All', 'New York', 'San Francisco', 'Los Angeles', 'Chicago', 'Boston', 'Seattle', 'Austin', 'Remote'];

  const jobs: Job[] = [
    {
      id: 1,
      title: 'Senior Frontend Developer',
      company: 'TechCorp Inc.',
      location: 'San Francisco',
      type: 'Full-time',
      salary: '$120,000 - $150,000',
      category: 'Technology & Software Development',
      description: 'We are looking for a skilled Frontend Developer to join our dynamic team. You will be responsible for building responsive web applications using modern JavaScript frameworks.',
      requirements: ['5+ years React experience', 'TypeScript proficiency', 'CSS expertise', 'Git version control'],
      benefits: ['Health insurance', 'Flexible hours', 'Remote work options', '401k matching'],
      postedDate: '2024-06-20',
      deadline: '2024-07-20',
      applicants: 45,
      isUrgent: true
    },
    {
      id: 2,
      title: 'Digital Marketing Manager',
      company: 'Creative Solutions LLC',
      location: 'New York',
      type: 'Full-time',
      salary: '$70,000 - $90,000',
      category: 'Marketing & Digital Media',
      description: 'Lead our digital marketing initiatives and drive brand awareness across multiple channels. Perfect opportunity for a creative marketing professional.',
      requirements: ['3+ years digital marketing', 'SEO/SEM knowledge', 'Analytics tools', 'Content creation'],
      benefits: ['Health benefits', 'Professional development', 'Flexible schedule', 'Stock options'],
      postedDate: '2024-06-18',
      deadline: '2024-07-18',
      applicants: 32,
      isUrgent: false
    },
    {
      id: 3,
      title: 'Financial Analyst',
      company: 'Goldman Sachs',
      location: 'Chicago',
      type: 'Full-time',
      salary: '$85,000 - $110,000',
      category: 'Finance & Accounting',
      description: 'Join our finance team to analyze market trends, prepare financial reports, and support strategic decision-making processes.',
      requirements: ['Finance degree', 'Excel proficiency', '2+ years experience', 'CFA preferred'],
      benefits: ['Comprehensive insurance', 'Bonus structure', 'Career advancement', 'Training programs'],
      postedDate: '2024-06-22',
      deadline: '2024-07-25',
      applicants: 28,
      isUrgent: false
    },
    {
      id: 4,
      title: 'Registered Nurse - ICU',
      company: 'City General Hospital',
      location: 'Boston',
      type: 'Full-time',
      salary: '$75,000 - $95,000',
      category: 'Healthcare & Medical',
      description: 'Provide exceptional patient care in our Intensive Care Unit. Join a team committed to excellence in healthcare delivery.',
      requirements: ['RN license', 'ICU experience', 'BLS/ACLS certified', 'Bachelor\'s degree preferred'],
      benefits: ['Medical benefits', 'Retirement plan', 'Paid time off', 'Continuing education'],
      postedDate: '2024-06-19',
      deadline: '2024-07-30',
      applicants: 18,
      isUrgent: true
    },
    {
      id: 5,
      title: 'UX/UI Designer',
      company: 'Design Studio Pro',
      location: 'Los Angeles',
      type: 'Contract',
      salary: '$60 - $80/hour',
      category: 'Design & Creative Arts',
      description: 'Create intuitive and beautiful user experiences for our clients\' digital products. Work with cutting-edge design tools and methodologies.',
      requirements: ['Portfolio required', 'Figma expertise', 'User research skills', '3+ years experience'],
      benefits: ['Flexible schedule', 'Creative freedom', 'Latest tools', 'Networking opportunities'],
      postedDate: '2024-06-21',
      deadline: '2024-07-15',
      applicants: 41,
      isUrgent: false
    },
    {
      id: 6,
      title: 'Data Scientist',
      company: 'Analytics Pro',
      location: 'Seattle',
      type: 'Full-time',
      salary: '$130,000 - $160,000',
      category: 'Data Science & Analytics',
      description: 'Leverage machine learning and statistical analysis to derive insights from complex datasets. Shape data-driven decisions.',
      requirements: ['Python/R proficiency', 'Machine learning', 'Statistics background', 'PhD preferred'],
      benefits: ['Top-tier salary', 'Research budget', 'Conference attendance', 'Stock options'],
      postedDate: '2024-06-17',
      deadline: '2024-07-20',
      applicants: 67,
      isUrgent: true
    },
    {
      id: 7,
      title: 'Sales Representative',
      company: 'Growth Dynamics',
      location: 'Austin',
      type: 'Full-time',
      salary: '$50,000 + Commission',
      category: 'Sales & Business Development',
      description: 'Drive revenue growth through strategic client relationships and new business development. Excellent opportunity for career growth.',
      requirements: ['Sales experience', 'CRM knowledge', 'Communication skills', 'Goal-oriented'],
      benefits: ['Uncapped commission', 'Car allowance', 'Health insurance', 'Performance bonuses'],
      postedDate: '2024-06-23',
      deadline: '2024-08-01',
      applicants: 23,
      isUrgent: false
    },
    {
      id: 8,
      title: 'Remote Customer Success Manager',
      company: 'SaaS Solutions',
      location: 'Remote',
      type: 'Remote',
      salary: '$65,000 - $85,000',
      category: 'Customer Service & Support',
      description: 'Ensure customer satisfaction and retention while driving product adoption. Work remotely with a global team.',
      requirements: ['Customer service experience', 'SaaS knowledge', 'Communication skills', 'Problem-solving'],
      benefits: ['100% remote', 'Flexible hours', 'Home office stipend', 'Professional development'],
      postedDate: '2024-06-16',
      deadline: '2024-07-16',
      applicants: 89,
      isUrgent: false
    }
  ];

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || job.category === selectedCategory;
    const matchesType = selectedType === 'All' || job.type === selectedType;
    const matchesLocation = selectedLocation === 'All' || job.location === selectedLocation;

    return matchesSearch && matchesCategory && matchesType && matchesLocation;
  });

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Full-time': return 'type-full-time';
      case 'Part-time': return 'type-part-time';
      case 'Contract': return 'type-contract';
      case 'Remote': return 'type-remote';
      case 'Hybrid': return 'type-hybrid';
      default: return 'type-default';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const handleApplyClick = (job: Job) => {
    setSelectedJob(job);
    setIsApplicationModalOpen(true);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type === 'application/pdf' || file.type.includes('document')) {
        setCvFile(file);
      } else {
        alert('Please upload a PDF or document file.');
      }
    }
  };

  const handleSubmitApplication = () => {
    if (!cvFile) {
      alert('Please upload your CV before submitting the application.');
      return;
    }

    alert(`Your application for ${selectedJob?.title} has been submitted successfully!`);

    // Reset form
    setIsApplicationModalOpen(false);
    setCvFile(null);
    setCoverLetter('');
    setSelectedJob(null);
  };

  return (
    <div className="job-opportunities">
      {/* Header Section */}
      <section className="header-section">
        <div className="container">
          <h1>Job Opportunities</h1>
          <p>Discover your next career opportunity with top companies across various industries.</p>
          <div className="stats-container">
            <div className="stat-item">
              <Briefcase className="icon" />
              <span>{filteredJobs.length} Active Jobs</span>
            </div>
            <div className="stat-item">
              <Building className="icon" />
              <span>{new Set(jobs.map(job => job.company)).size} Companies</span>
            </div>
            <div className="stat-item">
              <MapPin className="icon" />
              <span>{new Set(jobs.map(job => job.location)).size} Locations</span>
            </div>
          </div>
        </div>
      </section>

      <section className="search-filter-section">
        <div className="container">
          {/* Search Bar */}
          <div className="search-container">
            <div className="search-input-wrapper">
              <Search className="search-icon" />
              <input
                type="text"
                placeholder="Search jobs, companies, or keywords..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="filters-container">
            <Filter className="filter-icon" />
            <span className="filter-label">Filter by:</span>
            
            <select 
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="filter-select"
            >
              {jobCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <select 
              value={selectedType} 
              onChange={(e) => setSelectedType(e.target.value)}
              className="filter-select"
            >
              {jobTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>

            <select 
              value={selectedLocation} 
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="filter-select"
            >
              {locations.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </select>

            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
                setSelectedType('All');
                setSelectedLocation('All');
              }}
              className="clear-filters-btn"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </section>

      {/* Jobs Grid */}
      <section className="jobs-section">
        <div className="container">
          <div className="jobs-grid">
            {filteredJobs.map((job) => (
              <div key={job.id} className="job-card">
                {job.isUrgent && (
                  <div className="urgent-badge">
                    URGENT
                  </div>
                )}
                
                <div className="job-header">
                  <div className="job-meta">
                    <span className={`job-type-badge ${getTypeColor(job.type)}`}>
                      {job.type}
                    </span>
                    <div className="job-stats">
                      <div>Posted {formatDate(job.postedDate)}</div>
                      <div className="applicants">
                        <Users className="icon" />
                        <span>{job.applicants} applicants</span>
                      </div>
                    </div>
                  </div>
                  
                  <h3 className="job-title">{job.title}</h3>
                  
                  <div className="job-details">
                    <div className="company-location">
                      <Building className="icon" />
                      <span>{job.company}</span>
                    </div>
                    <div className="company-location">
                      <MapPin className="icon" />
                      <span>{job.location}</span>
                    </div>
                  </div>

                  <div className="salary">
                    <DollarSign className="icon" />
                    <span>{job.salary}</span>
                  </div>

                  <p className="job-description">{job.description}</p>
                </div>
                
                <div className="job-content">
                  {/* Requirements */}
                  <div className="requirements-section">
                    <h4>Key Requirements:</h4>
                    <div className="tags">
                      {job.requirements.slice(0, 3).map((req, index) => (
                        <span key={index} className="tag">
                          {req}
                        </span>
                      ))}
                      {job.requirements.length > 3 && (
                        <span className="tag">
                          +{job.requirements.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Benefits */}
                  <div className="benefits-section">
                    <h4>Benefits:</h4>
                    <div className="tags">
                      {job.benefits.slice(0, 3).map((benefit, index) => (
                        <span key={index} className="tag benefit-tag">
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Deadline */}
                  <div className="deadline">
                    <Clock className="icon" />
                    <span>Apply before {formatDate(job.deadline)}</span>
                  </div>

                  {/* Apply Button */}
                  <button 
                    className="apply-btn"
                    onClick={() => handleApplyClick(job)}
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredJobs.length === 0 && (
            <div className="no-jobs">
              <Briefcase className="no-jobs-icon" />
              <h3>No jobs found</h3>
              <p>Try adjusting your search criteria or filters to find more opportunities.</p>
            </div>
          )}
        </div>
      </section>

      {/* Application Modal */}
      {isApplicationModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h2>Apply for {selectedJob?.title}</h2>
              <p>at {selectedJob?.company}</p>
              <button 
                className="close-btn"
                onClick={() => setIsApplicationModalOpen(false)}
              >
                <X className="icon" />
              </button>
            </div>
            
            <div className="modal-content">
              <div className="form-group">
                <label htmlFor="cv-upload">CV/Resume *</label>
                <div className="file-upload-area">
                  <input
                    id="cv-upload"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileUpload}
                    className="file-input"
                  />
                  <label htmlFor="cv-upload" className="file-upload-label">
                    <Upload className="upload-icon" />
                    <span>
                      {cvFile ? cvFile.name : 'Click to upload your CV/Resume'}
                    </span>
                    <span className="file-hint">
                      PDF, DOC, or DOCX (Max 5MB)
                    </span>
                  </label>
                  {cvFile && (
                    <button
                      onClick={() => setCvFile(null)}
                      className="remove-file-btn"
                    >
                      <X className="icon" />
                      Remove
                    </button>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="cover-letter">Cover Letter (Optional)</label>
                <textarea
                  id="cover-letter"
                  placeholder="Tell us why you're interested in this position..."
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  rows={4}
                  className="cover-letter-textarea"
                />
              </div>
            </div>

            <div className="modal-footer">
              <button
                onClick={() => setIsApplicationModalOpen(false)}
                className="cancel-btn"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitApplication}
                className="submit-btn"
              >
                Submit Application
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobOpportunities;