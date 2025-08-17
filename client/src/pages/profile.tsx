import { useState } from 'react';
import { Calendar, MapPin, Building, Clock, CheckCircle, XCircle, Loader, Eye, Edit, User, Briefcase, GraduationCap, FileText } from 'lucide-react';
import InterviewDetailsModal from '../components/interviewModal';
import '../styles/JobSeekerProfile.css';

const JobSeekerProfile = () => {
  const [selectedInterview, setSelectedInterview] = useState<{
    date: string;
    time: string;
    duration: number;
    type: 'In-Person' | 'Video Call' | 'Phone Call';
    location: string;
    interviewers: string[];
    notes: string;
    company: string;
    position: string;
  } | null>(null);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editProfile, setEditProfile] = useState({
    experience: '',
    education: '',
    coverLetter: ''
  });

  // Mock data for job seeker
  const userProfile = {
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    interests: ['Software Development', 'Data Science', 'UI/UX Design'],
    joinDate: 'January 2024',
    experience: 'Frontend Developer at TechCorp (2022-2024)\n• Developed responsive web applications using React and TypeScript\n• Collaborated with design team to implement pixel-perfect UI components\n• Improved application performance by 40% through code optimization\n\nJunior Developer at StartupXYZ (2020-2022)\n• Built REST APIs using Node.js and Express\n• Maintained and updated legacy systems\n• Participated in code reviews and agile development process',
    education: 'Bachelor of Science in Computer Science\nState University (2016-2020)\n• Graduated Magna Cum Laude (GPA: 3.8/4.0)\n• Relevant Coursework: Data Structures, Algorithms, Web Development, Database Design\n• Senior Project: Built a full-stack e-commerce application\n\nRelevant Certifications:\n• AWS Certified Developer Associate (2023)\n• Google Analytics Certified (2022)',
    coverLetter: 'Dear Hiring Manager,\n\nI am excited to apply for opportunities that align with my passion for creating innovative web solutions. With over 4 years of experience in frontend development and a strong foundation in modern web technologies, I am confident in my ability to contribute effectively to your team.\n\nIn my current role at TechCorp, I have successfully led the development of several high-impact projects, including a customer portal that increased user engagement by 60%. My expertise in React, TypeScript, and responsive design, combined with my collaborative approach and attention to detail, makes me well-suited for challenging development roles.\n\nI am particularly drawn to companies that value innovation, continuous learning, and making a positive impact through technology. I would welcome the opportunity to discuss how my skills and enthusiasm can contribute to your team\'s success.\n\nThank you for your consideration.\n\nBest regards,\nSarah Johnson'
  };

  // Job application statuses and their meanings
  const applicationStatuses = {
    pending: { label: 'Pending', color: 'profile-status-yellow', icon: Clock },
    reviewing: { label: 'Under Review', color: 'profile-status-blue', icon: Loader },
    interviewed: { label: 'Interviewed', color: 'profile-status-purple', icon: Calendar },
    accepted: { label: 'Accepted', color: 'profile-status-green', icon: CheckCircle },
    rejected: { label: 'Rejected', color: 'profile-status-red', icon: XCircle },
    withdrawn: { label: 'Withdrawn', color: 'profile-status-gray', icon: XCircle }
  } as const;

  // Event registration statuses
  const eventStatuses = {
    registered: { label: 'Registered', color: 'profile-status-green', icon: CheckCircle },
    waitlist: { label: 'Waitlisted', color: 'profile-status-yellow', icon: Clock },
    attended: { label: 'Attended', color: 'profile-status-blue', icon: CheckCircle },
    missed: { label: 'Missed', color: 'profile-status-red', icon: XCircle }
  } as const;

  // Mock job applications with interview details
  const jobApplications = [
    {
      id: 1,
      position: 'Senior Frontend Developer',
      company: 'TechCorp Inc.',
      appliedDate: '2024-01-15',
      status: 'reviewing' as keyof typeof applicationStatuses,
      salary: '$85,000 - $100,000',
      location: 'San Francisco, CA'
    },
    {
      id: 2,
      position: 'UI/UX Designer',
      company: 'Design Studio',
      appliedDate: '2024-01-10',
      status: 'interviewed' as keyof typeof applicationStatuses,
      salary: '$70,000 - $85,000',
      location: 'Remote',
      interviewDetails: {
        date: '2024-01-22',
        time: '2:00 PM',
        duration: 60,
        type: 'Video Call' as const,
        location: 'Zoom Meeting (link will be sent)',
        interviewers: ['Sarah Chen - Lead Designer', 'Mike Rodriguez - Product Manager'],
        notes: 'Please prepare a portfolio presentation (15 minutes) showcasing your best UI/UX work. We\'ll also discuss your design process and experience with user research. The interview will include a brief design challenge.',
        company: 'Design Studio',
        position: 'UI/UX Designer'
      }
    },
    {
      id: 3,
      position: 'Full Stack Developer',
      company: 'StartupXYZ',
      appliedDate: '2024-01-08',
      status: 'rejected' as keyof typeof applicationStatuses,
      salary: '$75,000 - $90,000',
      location: 'New York, NY'
    },
    {
      id: 4,
      position: 'Data Scientist',
      company: 'DataTech Solutions',
      appliedDate: '2024-01-20',
      status: 'accepted' as keyof typeof applicationStatuses,
      salary: '$95,000 - $110,000',
      location: 'Boston, MA'
    }
  ];

  // Mock event registrations
  const eventRegistrations = [
    {
      id: 1,
      title: 'Tech Career Fair 2024',
      date: '2024-02-15',
      time: '10:00 AM - 4:00 PM',
      location: 'Convention Center',
      status: 'registered' as keyof typeof eventStatuses,
      type: 'Job Fair'
    },
    {
      id: 2,
      title: 'Resume Writing Workshop',
      date: '2024-01-25',
      time: '2:00 PM - 4:00 PM',
      location: 'Online',
      status: 'attended' as keyof typeof eventStatuses,
      type: 'Workshop'
    },
    {
      id: 3,
      title: 'Industry Networking Night',
      date: '2024-01-18',
      time: '6:00 PM - 9:00 PM',
      location: 'Downtown Hotel',
      status: 'missed' as keyof typeof eventStatuses,
      type: 'Networking'
    },
    {
      id: 4,
      title: 'AI in Tech Panel Discussion',
      date: '2024-02-28',
      time: '1:00 PM - 3:00 PM',
      location: 'Tech Hub',
      status: 'waitlist' as keyof typeof eventStatuses,
      type: 'Panel'
    }
  ];

  return (
    <div className="profile-container">
      {/* Profile Header */}
      <div className="profile-card profile-shadow">
        <div className="profile-card-header profile-header-gradient profile-header-rounded">
          <div className="profile-header-content">
            <div className="profile-avatar profile-avatar-large">
              <div className="profile-avatar-fallback">
                {userProfile.name.split(' ').map(n => n[0]).join('')}
              </div>
            </div>
            <div>
              <h1 className="profile-name">{userProfile.name}</h1>
              <p className="profile-email">{userProfile.email}</p>
              <p className="profile-join-date">Member since {userProfile.joinDate}</p>
            </div>
          </div>
        </div>
        <div className="profile-card-content profile-card-content-padded">
          <div>
            <h3 className="profile-section-title profile-section-title-margin">Career Interests</h3>
            <div className="profile-interests-container">
              {userProfile.interests.map((interest) => (
                <span key={interest} className="profile-badge profile-badge-teal">
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Job Applications */}
      <div className="profile-card profile-shadow">
        <div className="profile-card-header">
          <h2 className="profile-card-title">Job Applications</h2>
        </div>
        <div className="profile-card-content">
          {jobApplications.length === 0 ? (
            <p className="profile-empty-state">No job applications yet</p>
          ) : (
            <div className="profile-applications-list">
              {jobApplications.map((application) => {
                const StatusIcon = applicationStatuses[application.status].icon;
                return (
                  <div key={application.id} className="profile-application-item">
                    <div className="profile-application-header">
                      <div>
                        <h3 className="profile-application-position">{application.position}</h3>
                        <div className="profile-application-company">
                          <Building className="profile-icon profile-icon-small" />
                          <span>{application.company}</span>
                        </div>
                      </div>
                      <div className="profile-application-status">
                        <StatusIcon className="profile-icon profile-icon-small" />
                        <span className={`profile-badge ${applicationStatuses[application.status].color}`}>
                          {applicationStatuses[application.status].label}
                        </span>
                        {application.status === 'interviewed' && application.interviewDetails && (
                          <button
                            className="profile-button profile-button-outline profile-button-small profile-button-interview"
                            onClick={() => setSelectedInterview(application.interviewDetails)}
                          >
                            <Eye className="profile-icon profile-icon-small profile-icon-margin" />
                            View Interview
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="profile-application-details">
                      <div className="profile-application-detail">
                        <Calendar className="profile-icon profile-icon-small" />
                        Applied: {new Date(application.appliedDate).toLocaleDateString()}
                      </div>
                      <div className="profile-application-detail">
                        <MapPin className="profile-icon profile-icon-small" />
                        {application.location}
                      </div>
                      <div className="profile-salary">
                        {application.salary}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Event Registrations */}
      <div className="profile-card profile-shadow">
        <div className="profile-card-header">
          <h2 className="profile-card-title">Event Registrations</h2>
        </div>
        <div className="profile-card-content">
          {eventRegistrations.length === 0 ? (
            <p className="profile-empty-state">No event registrations yet</p>
          ) : (
            <div className="profile-events-list">
              {eventRegistrations.map((event) => {
                const StatusIcon = eventStatuses[event.status].icon;
                return (
                  <div key={event.id} className="profile-event-item">
                    <div className="profile-event-header">
                      <div>
                        <h3 className="profile-event-title">{event.title}</h3>
                        <span className="profile-badge profile-badge-outline profile-badge-margin">{event.type}</span>
                      </div>
                      <div className="profile-event-status">
                        <StatusIcon className="profile-icon profile-icon-small" />
                        <span className={`profile-badge ${eventStatuses[event.status].color}`}>
                          {eventStatuses[event.status].label}
                        </span>
                      </div>
                    </div>
                    <div className="profile-event-details">
                      <div className="profile-event-detail">
                        <Calendar className="profile-icon profile-icon-small" />
                        {new Date(event.date).toLocaleDateString()}
                      </div>
                      <div className="profile-event-detail">
                        <Clock className="profile-icon profile-icon-small" />
                        {event.time}
                      </div>
                      <div className="profile-event-detail">
                        <MapPin className="profile-icon profile-icon-small" />
                        {event.location}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Profile Information */}
      <div className="profile-card profile-shadow">
        <div className="profile-card-header">
          <div className="profile-card-header-with-button">
            <h2 className="profile-card-title profile-card-title-with-icon">
              <User className="profile-icon profile-icon-medium profile-icon-margin" />
              Profile Information
            </h2>
            <button
              className="profile-button profile-button-outline profile-button-small profile-button-edit"
              onClick={() => {
                if (isEditingProfile) {
                  // Save logic would go here
                  setIsEditingProfile(false);
                } else {
                  setEditProfile({
                    experience: userProfile.experience,
                    education: userProfile.education,
                    coverLetter: userProfile.coverLetter
                  });
                  setIsEditingProfile(true);
                }
              }}
            >
              <Edit className="profile-icon profile-icon-small profile-icon-margin" />
              {isEditingProfile ? 'Save' : 'Edit'}
            </button>
          </div>
        </div>
        <div className="profile-card-content profile-profile-sections">
          {/* Experience */}
          <div>
            <h3 className="profile-section-title profile-section-title-with-icon">
              <Briefcase className="profile-icon profile-icon-small profile-icon-margin profile-icon-teal" />
              Experience
            </h3>
            {isEditingProfile ? (
              <textarea
                value={editProfile.experience}
                onChange={(e) => setEditProfile({...editProfile, experience: e.target.value})}
                placeholder="Describe your work experience..."
                className="profile-textarea profile-textarea-large"
              />
            ) : (
              <div className="profile-content-box">
                <p className="profile-content-text">
                  {userProfile.experience}
                </p>
              </div>
            )}
          </div>

          {/* Education */}
          <div>
            <h3 className="profile-section-title profile-section-title-with-icon">
              <GraduationCap className="profile-icon profile-icon-small profile-icon-margin profile-icon-teal" />
              Education
            </h3>
            {isEditingProfile ? (
              <textarea
                value={editProfile.education}
                onChange={(e) => setEditProfile({...editProfile, education: e.target.value})}
                placeholder="Describe your educational background..."
                className="profile-textarea profile-textarea-medium"
              />
            ) : (
              <div className="profile-content-box">
                <p className="profile-content-text">
                  {userProfile.education}
                </p>
              </div>
            )}
          </div>

          {/* Cover Letter */}
          <div>
            <h3 className="profile-section-title profile-section-title-with-icon">
              <FileText className="profile-icon profile-icon-small profile-icon-margin profile-icon-teal" />
              Cover Letter Template
            </h3>
            {isEditingProfile ? (
              <textarea
                value={editProfile.coverLetter}
                onChange={(e) => setEditProfile({...editProfile, coverLetter: e.target.value})}
                placeholder="Write your cover letter template..."
                className="profile-textarea profile-textarea-xlarge"
              />
            ) : (
              <div className="profile-content-box">
                <p className="profile-content-text">
                  {userProfile.coverLetter}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Status Legend */}
      <div className="profile-card profile-shadow">
        <div className="profile-card-header">
          <h2 className="profile-card-title profile-card-title-small">Status Legend</h2>
        </div>
        <div className="profile-card-content">
          <div className="profile-legend-grid">
            <div>
              <h4 className="profile-legend-title">Job Application Status</h4>
              <div className="profile-legend-list">
                {Object.entries(applicationStatuses).map(([key, status]) => (
                  <div key={key} className="profile-legend-item">
                    <span className={`profile-badge ${status.color}`}>{status.label}</span>
                    <span className="profile-legend-description">
                      {key === 'pending' && '- Application submitted, awaiting review'}
                      {key === 'reviewing' && '- HR is reviewing your application'}
                      {key === 'interviewed' && '- You have been interviewed'}
                      {key === 'accepted' && '- Congratulations! Job offer received'}
                      {key === 'rejected' && '- Application was not successful'}
                      {key === 'withdrawn' && '- You withdrew your application'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="profile-legend-title">Event Registration Status</h4>
              <div className="profile-legend-list">
                {Object.entries(eventStatuses).map(([key, status]) => (
                  <div key={key} className="profile-legend-item">
                    <span className={`profile-badge ${status.color}`}>{status.label}</span>
                    <span className="profile-legend-description">
                      {key === 'registered' && '- Successfully registered for event'}
                      {key === 'waitlist' && '- On waiting list for event'}
                      {key === 'attended' && '- You attended the event'}
                      {key === 'missed' && '- You missed the event'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interview Details Modal */}
      {selectedInterview && (
        <InterviewDetailsModal
          isOpen={!!selectedInterview}
          onClose={() => setSelectedInterview(null)}
          interviewDetails={selectedInterview}
        />
      )}
    </div>
  );
};

export default JobSeekerProfile;