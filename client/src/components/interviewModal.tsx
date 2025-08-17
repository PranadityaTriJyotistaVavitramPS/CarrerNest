import { Calendar, Clock, MapPin, Users, FileText, Building } from 'lucide-react';
import '../styles/interviewModal.css';

interface InterviewDetails {
  date: string;
  time: string;
  duration: number;
  type: 'In-Person' | 'Video Call' | 'Phone Call';
  location: string;
  interviewers: string[];
  notes: string;
  company: string;
  position: string;
}

interface InterviewDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  interviewDetails: InterviewDetails;
}

const InterviewDetailsModal = ({ isOpen, onClose, interviewDetails }: InterviewDetailsModalProps) => {
  const getTypeColor = (type: string) => {
    switch (type) {
      case 'In-Person':
        return 'interviewModal-badge-green';
      case 'Video Call':
        return 'interviewModal-badge-blue';
      case 'Phone Call':
        return 'interviewModal-badge-purple';
      default:
        return 'interviewModal-badge-gray';
    }
  };

  if (!isOpen) return null;

  return (
    <div className="interviewModal-overlay" onClick={onClose}>
      <div className="interviewModal-content" onClick={(e) => e.stopPropagation()}>
        <div className="interviewModal-header">
          <h2 className="interviewModal-title">
            Interview Details
          </h2>
          <button className="interviewModal-close-button" onClick={onClose}>
            ×
          </button>
        </div>
        
        <div className="interviewModal-body">
          {/* Header Info */}
          <div className="interviewModal-card">
            <div className="interviewModal-card-header interviewModal-card-header-small">
              <div className="interviewModal-header-info">
                <div>
                  <h3 className="interviewModal-card-title interviewModal-card-title-medium">{interviewDetails.position}</h3>
                  <div className="interviewModal-company-info">
                    <Building className="interviewModal-icon interviewModal-icon-small" />
                    <span>{interviewDetails.company}</span>
                  </div>
                </div>
                <span className={`interviewModal-badge ${getTypeColor(interviewDetails.type)}`}>
                  {interviewDetails.type}
                </span>
              </div>
            </div>
          </div>

          {/* Interview Details */}
          <div className="interviewModal-details-grid">
            <div className="interviewModal-card">
              <div className="interviewModal-card-content interviewModal-card-content-padded">
                <div className="interviewModal-details-section">
                  <div className="interviewModal-detail-item">
                    <Calendar className="interviewModal-icon interviewModal-icon-medium interviewModal-icon-teal interviewModal-icon-margin" />
                    <div>
                      <p className="interviewModal-detail-label">Date</p>
                      <p className="interviewModal-detail-value">
                        {new Date(interviewDetails.date).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>
                  
                  <div className="interviewModal-detail-item">
                    <Clock className="interviewModal-icon interviewModal-icon-medium interviewModal-icon-teal interviewModal-icon-margin" />
                    <div>
                      <p className="interviewModal-detail-label">Time & Duration</p>
                      <p className="interviewModal-detail-value">
                        {interviewDetails.time} ({interviewDetails.duration} minutes)
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="interviewModal-card">
              <div className="interviewModal-card-content interviewModal-card-content-padded">
                <div className="interviewModal-details-section">
                  <div className="interviewModal-detail-item interviewModal-detail-item-start">
                    <MapPin className="interviewModal-icon interviewModal-icon-medium interviewModal-icon-teal interviewModal-icon-margin interviewModal-icon-top" />
                    <div>
                      <p className="interviewModal-detail-label">Location</p>
                      <p className="interviewModal-detail-value">{interviewDetails.location}</p>
                    </div>
                  </div>
                  
                  <div className="interviewModal-detail-item interviewModal-detail-item-start">
                    <Users className="interviewModal-icon interviewModal-icon-medium interviewModal-icon-teal interviewModal-icon-margin interviewModal-icon-top" />
                    <div>
                      <p className="interviewModal-detail-label">Interviewers</p>
                      <div className="interviewModal-interviewers-list">
                        {interviewDetails.interviewers.map((interviewer, index) => (
                          <p key={index} className="interviewModal-detail-value">{interviewer}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Notes */}
          {interviewDetails.notes && (
            <div className="interviewModal-card">
              <div className="interviewModal-card-header">
                <h3 className="interviewModal-card-title interviewModal-card-title-medium interviewModal-card-title-with-icon">
                  <FileText className="interviewModal-icon interviewModal-icon-medium interviewModal-icon-teal interviewModal-icon-margin" />
                  Additional Notes
                </h3>
              </div>
              <div className="interviewModal-card-content">
                <div className="interviewModal-notes-box">
                  <p className="interviewModal-notes-text">
                    {interviewDetails.notes}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Preparation Tips */}
          <div className="interviewModal-card interviewModal-card-light">
            <div className="interviewModal-card-header">
              <h3 className="interviewModal-card-title interviewModal-card-title-medium interviewModal-card-title-teal">Interview Preparation Tips</h3>
            </div>
            <div className="interviewModal-card-content">
              <ul className="interviewModal-tips-list">
                <li className="interviewModal-tip-item">
                  <span className="interviewModal-bullet">•</span>
                  Review the job description and company information
                </li>
                <li className="interviewModal-tip-item">
                  <span className="interviewModal-bullet">•</span>
                  Prepare examples of your relevant experience
                </li>
                <li className="interviewModal-tip-item">
                  <span className="interviewModal-bullet">•</span>
                  Have questions ready to ask about the role and company
                </li>
                <li className="interviewModal-tip-item">
                  <span className="interviewModal-bullet">•</span>
                  Test your technology if it's a video call
                </li>
                <li className="interviewModal-tip-item">
                  <span className="interviewModal-bullet">•</span>
                  Plan to arrive 10-15 minutes early
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InterviewDetailsModal;