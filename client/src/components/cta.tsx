import { ArrowRight, Calendar, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/cta.css'; // Adjust the path as necessary

const CTA = () => {
  return (
    <section className="cta-section">
      <div className="cta-container">
        <div className="cta-content">
          <h2 className="cta-title">
            Ready to Take the Next Step?
          </h2>
          <p className="cta-description">
            Join thousands of professionals who have found their dream careers through CareerNest events.
          </p>
          
          <div className="cta-buttons">
            <Link to="/auth" className="button-link">
              <button className="btn btn-primary">
                <Users className="btn-icon-left" />
                Join CareerNest Today
                <ArrowRight className="arrow-icon" />
              </button>
            </Link>
            
            <Link to="/events" className="button-link">
              <button className="btn btn-outline">
                <Calendar className="btn-icon-left" />
                Browse Upcoming Events
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;