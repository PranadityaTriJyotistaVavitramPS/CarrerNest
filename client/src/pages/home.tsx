import Hero from "../components/hero";
import CTA from "../components/cta";
import "../styles/home.css";
import { Search, MapPin, Award, Clock } from 'lucide-react';

function Home(){
    return(
        <>
            <div className="home-container">
                <Hero />
                <div className="feature-section-container">
                    <div className="feature-section">
                        <div className="feature-section-header">
                            <h2> Why Choose Career Nest ?</h2>
                            <p>We make job searching and career advancement simple, efficient, and rewarding for both job seekers and employers.</p>
                        </div>
                        <div className="feature-section-content">
                            <div className="feature-item">
                                <Search className="feature-icon" />
                                <h3>Smart Job Matching</h3>
                                <p>Find opportunities that perfectly match your skills, experience, and career goals with out intelligent matching system.</p>
                            </div>
                            <div className="feature-item">
                                <MapPin className="feature-icon" />
                                <h3>Local & Remotes Events</h3>
                                <p>Attend job fairs in your area or join virtual events from the comfort of your home. Opportunities everywhere.</p>
                            </div>
                            <div className="feature-item">
                                <Award className="feature-icon" />
                                <h3>Premium Employers</h3>
                                <p>Connect directly with hiring managers from top companies across various industries and career levels</p>
                            </div>
                            <div className="feature-item">
                                <Clock className="feature-icon" />
                                <h3>Flexible Scheduling</h3>
                                <p>Find jobs that fit your schedule, whether you're looking for full-time, part-time, or freelance work.</p>
                            </div>
                        </div>
                    </div>
                </div>
                <CTA />
            </div>
        
        </>
    )
}

export default Home;