import { useState } from 'react';
import { Calendar, Clock, MapPin, Users, Building, Filter } from 'lucide-react';
import '../styles/eventPage.css'; // Adjust the path as necessary

const eventPage = () => {
  const [selectedType, setSelectedType] = useState('All');

   const events = [
    {
      id: 1,
      title: 'Tech Giants Career Fair 2024',
      date: '2024-07-15',
      time: '09:00 - 17:00',
      location: 'Convention Center Hall A',
      type: 'Job Fair',
      capacity: 500,
      registered: 387,
      description: 'Connect with leading technology companies and explore exciting career opportunities in software development, data science, and engineering.',
      companies: ['Google', 'Microsoft', 'Apple', 'Meta', 'Amazon'],
      isPremium: false
    },
    {
      id: 2,
      title: 'Resume Writing Masterclass',
      date: '2024-07-08',
      time: '14:00 - 16:00',
      location: 'Online Workshop',
      type: 'Workshop',
      capacity: 100,
      registered: 78,
      description: 'Learn how to craft a compelling resume that stands out to employers and gets you noticed in today\'s competitive job market.',
      isPremium: false
    },
    {
      id: 3,
      title: 'Healthcare Professionals Networking',
      date: '2024-07-20',
      time: '18:00 - 20:00',
      location: 'Medical Center Auditorium',
      type: 'Networking',
      capacity: 150,
      registered: 92,
      description: 'Network with healthcare professionals, learn about industry trends, and discover new opportunities in medical fields.',
      companies: ['Mayo Clinic', 'Johns Hopkins', 'Kaiser Permanente'],
      isPremium: false
    },
    {
      id: 4,
      title: 'Women in Leadership Panel',
      date: '2024-07-12',
      time: '10:00 - 12:00',
      location: 'Business District Conference Room',
      type: 'Panel',
      capacity: 200,
      registered: 156,
      description: 'Inspiring panel discussion featuring successful women leaders sharing their journey and insights on breaking barriers.',
      isPremium: false
    },
    {
      id: 5,
      title: 'Interview Skills & Confidence Building',
      date: '2024-07-25',
      time: '13:00 - 15:00',
      location: 'CareerNest Training Center',
      type: 'Workshop',
      capacity: 50,
      registered: 43,
      description: 'Master the art of interviewing with practical tips, mock interviews, and confidence-building exercises.',
      isPremium: false
    },
    {
      id: 6,
      title: 'Finance & Banking Career Expo',
      date: '2024-08-02',
      time: '10:00 - 16:00',
      location: 'Financial District Plaza',
      type: 'Job Fair',
      capacity: 300,
      registered: 201,
      description: 'Explore career opportunities in banking, investment, insurance, and financial planning with top financial institutions.',
      companies: ['JPMorgan Chase', 'Goldman Sachs', 'Wells Fargo', 'Bank of America'],
      isPremium: false
    },
    {
      id: 7,
      title: 'Startup Ecosystem & Entrepreneurship',
      date: '2024-07-30',
      time: '16:00 - 19:00',
      location: 'Innovation Hub',
      type: 'Seminar',
      capacity: 120,
      registered: 89,
      description: 'Learn about the startup ecosystem, funding opportunities, and how to launch your own business venture.',
      isPremium: false
    },
    {
      id: 8,
      title: 'Remote Work Best Practices',
      date: '2024-08-05',
      time: '11:00 - 13:00',
      location: 'Online Seminar',
      type: 'Seminar',
      capacity: 200,
      registered: 167,
      description: 'Discover strategies for successful remote work, productivity tips, and how to maintain work-life balance.',
      isPremium: false
    },
    {
      id: 9,
      title: 'Remote Work Best Practices',
      date: '2024-08-05',
      time: '11:00 - 13:00',
      location: 'Online Seminar',
      type: 'Seminar',
      capacity: 200,
      registered: 167,
      description: 'Discover strategies for successful remote work, productivity tips, and how to maintain work-life balance.',
      isPremium: false
    },
    {
      id: 10,
      title: 'Remote Work Best Practices',
      date: '2024-08-05',
      time: '11:00 - 13:00',
      location: 'Online Seminar',
      type: 'Seminar',
      capacity: 200,
      registered: 167,
      description: 'Discover strategies for successful remote work, productivity tips, and how to maintain work-life balance.',
      isPremium: false
    },
    {
      id: 11,
      title: 'Remote Work Best Practices',
      date: '2024-08-05',
      time: '11:00 - 13:00',
      location: 'Online Seminar',
      type: 'Seminar',
      capacity: 200,
      registered: 167,
      description: 'Discover strategies for successful remote work, productivity tips, and how to maintain work-life balance.',
      isPremium: false
    },
    {
      id: 12,
      title: 'Remote Work Best Practices',
      date: '2024-08-05',
      time: '11:00 - 13:00',
      location: 'Online Seminar',
      type: 'Seminar',
      capacity: 200,
      registered: 167,
      description: 'Discover strategies for successful remote work, productivity tips, and how to maintain work-life balance.',
      isPremium: false
    }
  ];

  const eventTypes = ['All', 'Job Fair', 'Workshop', 'Networking', 'Panel', 'Seminar'];

  const filteredEvents = selectedType === 'All' 
    ? events 
    : events.filter(event => event.type === selectedType);

    const getTypeColorClass = (type:any) => {
      switch (type) {
        case 'Job Fair': return 'bg-jobfair';
        case 'Workshop': return 'bg-workshop';
        case 'Networking': return 'bg-networking';
        case 'Panel': return 'bg-panel';
        case 'Seminar': return 'bg-seminar';
        default: return 'badge-default';
    }
  };

  const formatDate = (dateString:any) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="event-page">
      <header className="event-header">
        <h1 className="event-title">Event Schedule</h1>
        <p className="event-subtitle">
          Discover upcoming career events, workshops, and networking opportunities designed to advance your professional journey.
        </p>
      </header>

      <section className="event-filter">
        <Filter className="icon" />
        <span className="filter-label">Filter by type:</span>
        {eventTypes.map((type) => (
          <button
            key={type}
            onClick={() => setSelectedType(type)}
            className={`filter-button ${selectedType === type ? 'active' : ''}`}
          >
            {type}
          </button>
        ))}
      </section>

      <main className="events-grid">
        {filteredEvents.map((event) => (
          <div key={event.id} className="event-card">
            <div>
              <div className='event-card-head-info'>
                <span className={`event-badge ${getTypeColorClass(event.type)}`}>{event.type}</span>
                {event.isPremium && <span className="premium-badge">Premium</span>}
              </div>
              <h2 className="event-name">{event.title}</h2>
              <p className="event-desc">{event.description}</p>
            </div>
            <div className="event-info">
              <p className='event-info-date'><Calendar className="icon" /> {formatDate(event.date)}</p>
              <p className='event-info-info'><Clock className="icon" /> {event.time}</p>
              <p className='event-info-info'><MapPin className="icon" /> {event.location}</p>
              <p className='event-info-info'><Users className="icon" /> {event.registered}/{event.capacity} registered</p>
              {event.companies && (
                <div className="event-companies">
                  <Building className="icon" />
                  <div className="company-list">
                    {event.companies.map((company, i) => (
                      <span key={i} className="company-badge">{company}</span>
                    ))}
                  </div>
                </div>
              )}
              <button 
                className="register-button"
                disabled={event.registered >= event.capacity}
              >
                {event.registered >= event.capacity ? 'Event Full' : 'Register Now'}
              </button>
            </div>
          </div>
        ))}
        {filteredEvents.length === 0 && (
          <div className="no-events">
            <h3>No events found</h3>
            <p>Try selecting a different event type to see more events.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default eventPage;
