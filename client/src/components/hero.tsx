import { ArrowRight, Users, Briefcase, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/hero.css'

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-grid">
          {/* Left Content */}
          <div className="hero-content">
            <h1 className="hero-title">
              Your Career Journey
              <span className="hero-title-accent">Starts Here</span>
            </h1>
            <p className="hero-description">
              Connect with top employers, discover exciting opportunities, and take the next step in your professional journey at CareerNest job fairs.
            </p>
            <div className="hero-buttons">
              <Link to="/jobs" className="button-link">
                <button className="btn-btn-primary">
                  Explore Opportunities
                  <ArrowRight className="arrow-icon" />
                </button>
              </Link>
              <Link to="/events" className="button-link">
                <button className="btn-btn-outline">
                  View Upcoming Events
                </button>
              </Link>
            </div>
          </div>

          {/* Right Content - Stats */}
          <div className="hero-stats">
            <div className="stats-card">
              <h3 className="stats-title">Join Thousands of Success Stories</h3>
              <div className="stats-list">
                <div className="stat-item">
                  <div className="stat-icon">
                    <Users className="icon" />
                  </div>
                  <div className="stat-text">
                    <p className="stat-number">10,000+</p>
                    <p className="stat-label">Job Seekers Connected</p>
                  </div>
                </div>
                <div className="stat-item">
                  <div className="stat-icon">
                    <Briefcase className="icon" />
                  </div>
                  <div className="stat-text">
                    <p className="stat-number">500+</p>
                    <p className="stat-label">Partner Companies</p>
                  </div>
                </div>
                <div className="stat-item">
                  <div className="stat-icon">
                    <Calendar className="icon" />
                  </div>
                  <div className="stat-text">
                    <p className="stat-number">50+</p>
                    <p className="stat-label">Events Annually</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;