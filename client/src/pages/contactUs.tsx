import { Mail, Phone, MapPin } from 'lucide-react';
import '../styles/contactUs.css';

const ContactUs = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted');
  };

  return (
    <div className="contactUs-container">
      
      <main className="contactUs-main">
        <div className="contactUs-content">
          <div className="contactUs-header">
            <h1 className="contactUs-title">Contact Us</h1>
            <p className="contactUs-subtitle">
              Get in touch with us. We'd love to hear from you.
            </p>
          </div>

          <div className="contactUs-grid">
            <div className="contactUs-card">
              <div className="contactUs-card-header">
                <h2 className="contactUs-card-title">Send us a message</h2>
                <p className="contactUs-card-description">
                  Fill out the form below and we'll get back to you as soon as possible.
                </p>
              </div>
              <div className="contactUs-card-content">
                <form onSubmit={handleSubmit} className="contactUs-form">
                  <div className="contactUs-form-row">
                    <div className="contactUs-form-group">
                      <label htmlFor="firstName" className="contactUs-label">First Name</label>
                      <input 
                        id="firstName" 
                        className="contactUs-input" 
                        placeholder="John" 
                        required 
                      />
                    </div>
                    <div className="contactUs-form-group">
                      <label htmlFor="lastName" className="contactUs-label">Last Name</label>
                      <input 
                        id="lastName" 
                        className="contactUs-input" 
                        placeholder="Doe" 
                        required 
                      />
                    </div>
                  </div>
                  
                  <div className="contactUs-form-group">
                    <label htmlFor="email" className="contactUs-label">Email</label>
                    <input 
                      id="email" 
                      type="email" 
                      className="contactUs-input" 
                      placeholder="john@example.com" 
                      required 
                    />
                  </div>
                  
                  <div className="contactUs-form-group">
                    <label htmlFor="subject" className="contactUs-label">Subject</label>
                    <input 
                      id="subject" 
                      className="contactUs-input" 
                      placeholder="How can we help you?" 
                      required 
                    />
                  </div>
                  
                  <div className="contactUs-form-group">
                    <label htmlFor="message" className="contactUs-label">Message</label>
                    <textarea 
                      id="message" 
                      className="contactUs-textarea" 
                      placeholder="Tell us more about your inquiry..." 
                      required 
                    />
                  </div>
                  
                  <button type="submit" className="contactUs-button">
                    Send Message
                  </button>
                </form>
              </div>
            </div>

            {/* Contact Information */}
            <div className="contactUs-info-container">
              <div className="contactUs-card">
                <div className="contactUs-card-header">
                  <h2 className="contactUs-card-title">Get in Touch</h2>
                  <p className="contactUs-card-description">
                    Reach out to us through any of these channels.
                  </p>
                </div>
                <div className="contactUs-card-content contactUs-info-content">
                  <div className="contactUs-contact-item">
                    <Mail className="contactUs-icon" />
                    <div className="contactUs-contact-details">
                      <h3>Email</h3>
                      <p>gedearisudana16@gmail.com</p>
                    </div>
                  </div>
                  
                  <div className="contactUs-contact-item">
                    <Phone className="contactUs-icon" />
                    <div className="contactUs-contact-details">
                      <h3>Phone</h3>
                      <p>+6281575002235</p>
                    </div>
                  </div>
                  
                  <div className="contactUs-contact-item">
                    <MapPin className="contactUs-icon" />
                    <div className="contactUs-contact-details">
                      <h3>Address</h3>
                      <p>
                        Perumahan Jangli Permai JL Yupiter VI Blok G/31
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="contactUs-card">
                <div className="contactUs-card-header">
                  <h2 className="contactUs-card-title">Office Hours</h2>
                </div>
                <div className="contactUs-card-content">
                  <div className="contactUs-hours-content">
                    <div className="contactUs-hours-row">
                      <span className="contactUs-hours-day">Monday - Friday</span>
                      <span className="contactUs-hours-time">9:00 AM - 6:00 PM</span>
                    </div>
                    <div className="contactUs-hours-row">
                      <span className="contactUs-hours-day">Saturday</span>
                      <span className="contactUs-hours-time">10:00 AM - 4:00 PM</span>
                    </div>
                    <div className="contactUs-hours-row">
                      <span className="contactUs-hours-day">Sunday</span>
                      <span className="contactUs-hours-time">Closed</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ContactUs;