import React, { useState, useEffect } from 'react';
import '../App.css';

const Sports = () => {
  const [activeSport, setActiveSport] = useState('archery');
  const [events, setEvents] = useState([]);
  const [trainingPrograms, setTrainingPrograms] = useState([]);

  useEffect(() => {
    // Fetch sports events
    const sportEvents = [
      {
        id: 1,
        title: 'National Archery Championship',
        sport: 'archery',
        date: '2024-03-15',
        location: 'Denver, CO',
        participants: 250,
        status: 'upcoming',
        difficulty: 'Expert',
        prize: '$25,000',
        image: 'https://images.unsplash.com/photo-1519058082700-08a0b56da9b4?w=600&h=400&fit=crop'
      },
      {
        id: 2,
        title: 'Western Hunting Expo & Competition',
        sport: 'hunting',
        date: '2024-04-22',
        location: 'Salt Lake City, UT',
        participants: 500,
        status: 'upcoming',
        difficulty: 'Intermediate',
        prize: 'Gear Package',
        image: 'https://images.unsplash.com/photo-1559253664-ca249d4608c6?w=600&h=400&fit=crop'
      },
      {
        id: 3,
        title: 'Precision Shooting Championship',
        sport: 'shooting',
        date: '2024-05-10',
        location: 'Phoenix, AZ',
        participants: 180,
        status: 'upcoming',
        difficulty: 'Professional',
        prize: '$50,000',
        image: 'https://images.unsplash.com/photo-1564598552151-5a0c0c3c7c2b?w=600&h=400&fit=crop'
      },
      {
        id: 4,
        title: 'Mountain Climbing Expedition',
        sport: 'climbing',
        date: '2024-06-05',
        location: 'Boulder, CO',
        participants: 75,
        status: 'upcoming',
        difficulty: 'Advanced',
        prize: 'Sponsorship',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop'
      },
      {
        id: 5,
        title: 'Wilderness Survival Challenge',
        sport: 'survival',
        date: '2024-07-18',
        location: 'Olympic National Park, WA',
        participants: 100,
        status: 'upcoming',
        difficulty: 'Extreme',
        prize: '$15,000',
        image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=400&fit=crop'
      },
      {
        id: 6,
        title: 'International Fishing Tournament',
        sport: 'fishing',
        date: '2024-08-30',
        location: 'Key West, FL',
        participants: 300,
        status: 'upcoming',
        difficulty: 'All Levels',
        prize: '$100,000',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop'
      }
    ];

    // Training programs
    const programs = [
      {
        id: 1,
        title: 'Advanced Archery Mastery',
        sport: 'archery',
        duration: '8 weeks',
        level: 'Advanced',
        instructor: 'Marcus Thorne',
        price: 899,
        rating: 4.9,
        spots: 12,
        features: ['Personal Coaching', 'Video Analysis', 'Equipment Tuning']
      },
      {
        id: 2,
        title: 'Precision Shooting Fundamentals',
        sport: 'shooting',
        duration: '6 weeks',
        level: 'Beginner',
        instructor: 'Sarah Chen',
        price: 649,
        rating: 4.7,
        spots: 20,
        features: ['Range Time', 'Safety Certification', 'Gear Basics']
      },
      {
        id: 3,
        title: 'Wilderness Survival Intensive',
        sport: 'survival',
        duration: '5 days',
        level: 'Intermediate',
        instructor: 'James Wilson',
        price: 1299,
        rating: 4.8,
        spots: 8,
        features: ['Field Training', 'Emergency Skills', 'Navigation']
      },
      {
        id: 4,
        title: 'Big Game Hunting Strategy',
        sport: 'hunting',
        duration: '4 weeks',
        level: 'Expert',
        instructor: 'Robert Hayes',
        price: 749,
        rating: 4.9,
        spots: 15,
        features: ['Tracking Skills', 'Gear Optimization', 'Field Ethics']
      },
      {
        id: 5,
        title: 'Mountain Climbing Certification',
        sport: 'climbing',
        duration: '10 days',
        level: 'Advanced',
        instructor: 'Lisa Park',
        price: 1599,
        rating: 4.6,
        spots: 10,
        features: ['Technical Skills', 'Safety Systems', 'Route Planning']
      },
      {
        id: 6,
        title: 'Sport Fishing Techniques',
        sport: 'fishing',
        duration: '3 days',
        level: 'All Levels',
        instructor: 'Mike Johnson',
        price: 399,
        rating: 4.5,
        spots: 25,
        features: ['Casting Mastery', 'Species Knowledge', 'Equipment Guide']
      }
    ];

    setEvents(sportEvents);
    setTrainingPrograms(programs);
  }, []);

  const sportsCategories = [
    {
      id: 'archery',
      name: 'Archery',
      icon: '🏹',
      description: 'Precision target and field archery competitions',
      participantCount: 12500,
      eventCount: 45,
      color: '#667eea'
    },
    {
      id: 'hunting',
      name: 'Hunting',
      icon: '🎯',
      description: 'Big game and sport hunting events',
      participantCount: 25000,
      eventCount: 68,
      color: '#4CAF50'
    },
    {
      id: 'shooting',
      name: 'Precision Shooting',
      icon: '🔫',
      description: 'Long-range and tactical shooting competitions',
      participantCount: 18000,
      eventCount: 52,
      color: '#FF6B6B'
    },
    {
      id: 'climbing',
      name: 'Mountain Climbing',
      icon: '🧗',
      description: 'Rock climbing and mountaineering expeditions',
      participantCount: 8500,
      eventCount: 28,
      color: '#FFC107'
    },
    {
      id: 'survival',
      name: 'Wilderness Survival',
      icon: '🔥',
      description: 'Bushcraft and survival skill challenges',
      participantCount: 6200,
      eventCount: 19,
      color: '#9C27B0'
    },
    {
      id: 'fishing',
      name: 'Sport Fishing',
      icon: '🎣',
      description: 'Freshwater and saltwater fishing tournaments',
      participantCount: 22000,
      eventCount: 75,
      color: '#2196F3'
    }
  ];

  const featuredAthletes = [
    {
      id: 1,
      name: 'Alex Morgan',
      sport: 'archery',
      achievements: ['World Champion 2023', 'Olympic Silver Medalist'],
      image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&h=400&fit=crop',
      ranking: '#1'
    },
    {
      id: 2,
      name: 'David Chen',
      sport: 'shooting',
      achievements: ['National Record Holder', '5x Tournament Winner'],
      image: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=400&h=400&fit=crop',
      ranking: '#2'
    },
    {
      id: 3,
      name: 'Elena Rodriguez',
      sport: 'climbing',
      achievements: ['Everest Summit', 'Free Climbing Pioneer'],
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop',
      ranking: '#3'
    },
    {
      id: 4,
      name: 'Marcus Thorne',
      sport: 'hunting',
      achievements: ['Conservation Award', 'Expert Guide'],
      image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&h=400&fit=crop',
      ranking: '#1'
    }
  ];

  const rankings = [
    { rank: 1, name: 'Alex Morgan', sport: 'Archery', points: 9850, change: '▲' },
    { rank: 2, name: 'David Chen', sport: 'Shooting', points: 9420, change: '▲' },
    { rank: 3, name: 'Sarah Johnson', sport: 'Hunting', points: 9150, change: '▼' },
    { rank: 4, name: 'Mike Rodriguez', sport: 'Fishing', points: 8920, change: '▲' },
    { rank: 5, name: 'Lisa Wang', sport: 'Archery', points: 8760, change: '▲' },
    { rank: 6, name: 'James Wilson', sport: 'Survival', points: 8450, change: '-' },
    { rank: 7, name: 'Emma Davis', sport: 'Climbing', points: 8210, change: '▼' },
    { rank: 8, name: 'Robert Kim', sport: 'Shooting', points: 7980, change: '▲' }
  ];

  const filteredEvents = events.filter(event => event.sport === activeSport);
  const filteredPrograms = trainingPrograms.filter(program => program.sport === activeSport);
  const currentSport = sportsCategories.find(sport => sport.id === activeSport);

  return (
    <div className="sports-page">
      {/* Hero Banner */}
      <section className="sports-hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              <span className="title-line">Compete.</span>
              <span className="title-line">Train.</span>
              <span className="title-line">Excel.</span>
            </h1>
            <p className="hero-subtitle">
              Join the world's largest community of outdoor sports enthusiasts. 
              From amateur to pro, find your next challenge.
            </p>
            <div className="hero-search">
              <input 
                type="text" 
                placeholder="Search events, tournaments, or training..." 
                className="search-input"
              />
              <button className="search-btn">Search</button>
            </div>
          </div>
        </div>
      </section>

      {/* Sports Categories */}
      <section className="categories-section">
        <div className="container">
          <h2 className="section-title">Explore Sports</h2>
          <div className="categories-grid">
            {sportsCategories.map((sport) => (
              <div 
                key={sport.id}
                className={`category-card ${activeSport === sport.id ? 'active' : ''}`}
                onClick={() => setActiveSport(sport.id)}
                style={{ '--sport-color': sport.color }}
              >
                <div className="category-icon" style={{ backgroundColor: sport.color }}>
                  {sport.icon}
                </div>
                <div className="category-info">
                  <h3>{sport.name}</h3>
                  <p>{sport.description}</p>
                  <div className="category-stats">
                    <span className="stat">
                      <strong>{sport.participantCount.toLocaleString()}</strong> Participants
                    </span>
                    <span className="stat">
                      <strong>{sport.eventCount}</strong> Events
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Current Sport Focus */}
      <section className="sport-focus-section">
        <div className="container">
          <div className="focus-header">
            <div className="sport-header">
              <span className="sport-icon" style={{ backgroundColor: currentSport?.color }}>
                {currentSport?.icon}
              </span>
              <div>
                <h2>{currentSport?.name}</h2>
                <p className="sport-description">{currentSport?.description}</p>
              </div>
            </div>
            <button className="btn btn-primary">Join Community</button>
          </div>

          {/* Featured Events */}
          <div className="events-section">
            <div className="section-header">
              <h3>Upcoming Events</h3>
              <a href="/events" className="view-all">View All →</a>
            </div>
            <div className="events-grid">
              {filteredEvents.map((event) => (
                <div key={event.id} className="event-card">
                  <div className="event-image">
                    <img src={event.image} alt={event.title} />
                    <span className="event-status">{event.status}</span>
                    <span className="event-difficulty">{event.difficulty}</span>
                  </div>
                  <div className="event-info">
                    <h4>{event.title}</h4>
                    <div className="event-meta">
                      <span className="meta-item">📅 {new Date(event.date).toLocaleDateString()}</span>
                      <span className="meta-item">📍 {event.location}</span>
                      <span className="meta-item">👥 {event.participants} participants</span>
                    </div>
                    <div className="event-prize">
                      <span className="prize-label">Prize Pool:</span>
                      <span className="prize-amount">{event.prize}</span>
                    </div>
                    <div className="event-actions">
                      <button className="btn btn-primary btn-small">Register Now</button>
                      <button className="btn btn-outline btn-small">More Info</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Training Programs */}
          <div className="training-section">
            <div className="section-header">
              <h3>Training Programs</h3>
              <a href="/training" className="view-all">View All →</a>
            </div>
            <div className="programs-grid">
              {filteredPrograms.map((program) => (
                <div key={program.id} className="program-card">
                  <div className="program-header">
                    <h4>{program.title}</h4>
                    <span className="program-level">{program.level}</span>
                  </div>
                  <div className="program-details">
                    <div className="detail-item">
                      <span className="detail-label">Duration:</span>
                      <span className="detail-value">{program.duration}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Instructor:</span>
                      <span className="detail-value">{program.instructor}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Rating:</span>
                      <span className="detail-value">
                        {'★'.repeat(Math.floor(program.rating))} {program.rating}
                      </span>
                    </div>
                  </div>
                  <div className="program-features">
                    {program.features.map((feature, index) => (
                      <span key={index} className="feature-tag">{feature}</span>
                    ))}
                  </div>
                  <div className="program-footer">
                    <div className="program-price">
                      <span className="price">${program.price}</span>
                      <span className="spots-left">{program.spots} spots left</span>
                    </div>
                    <button className="btn btn-primary">Enroll Now</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Athletes */}
      <section className="athletes-section">
        <div className="container">
          <h2 className="section-title">Featured Athletes</h2>
          <div className="athletes-grid">
            {featuredAthletes.map((athlete) => (
              <div key={athlete.id} className="athlete-card">
                <div className="athlete-image">
                  <img src={athlete.image} alt={athlete.name} />
                  <div className="athlete-ranking">{athlete.ranking}</div>
                </div>
                <div className="athlete-info">
                  <h3>{athlete.name}</h3>
                  <p className="athlete-sport">{athlete.sport}</p>
                  <div className="athlete-achievements">
                    {athlete.achievements.map((achievement, index) => (
                      <span key={index} className="achievement">{achievement}</span>
                    ))}
                  </div>
                  <button className="btn btn-outline">View Profile</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rankings */}
      <section className="rankings-section">
        <div className="container">
          <div className="rankings-header">
            <h2 className="section-title">Current Rankings</h2>
            <div className="ranking-filters">
              <button className="filter-btn active">All Sports</button>
              <button className="filter-btn">Archery</button>
              <button className="filter-btn">Shooting</button>
              <button className="filter-btn">Hunting</button>
            </div>
          </div>
          <div className="rankings-table">
            <table>
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Athlete</th>
                  <th>Sport</th>
                  <th>Points</th>
                  <th>Change</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {rankings.map((row) => (
                  <tr key={row.rank}>
                    <td className="rank-cell">
                      <span className={`rank-number ${row.rank <= 3 ? 'top-three' : ''}`}>
                        {row.rank}
                      </span>
                    </td>
                    <td className="athlete-cell">
                      <div className="athlete-name">{row.name}</div>
                    </td>
                    <td className="sport-cell">{row.sport}</td>
                    <td className="points-cell">{row.points.toLocaleString()}</td>
                    <td className="change-cell">
                      <span className={`change ${row.change === '▲' ? 'up' : row.change === '▼' ? 'down' : ''}`}>
                        {row.change}
                      </span>
                    </td>
                    <td className="action-cell">
                      <button className="btn btn-small">Challenge</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-content">
            <div className="stat-card">
              <div className="stat-icon">🏆</div>
              <h3>245+</h3>
              <p>Tournaments Completed</p>
            </div>
            <div className="stat-card">
              <div className="stat-icon">👥</div>
              <h3>45K+</h3>
              <p>Active Community Members</p>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🎯</div>
              <h3>92%</h3>
              <p>Member Satisfaction Rate</p>
            </div>
            <div className="stat-card">
              <div className="stat-icon">💼</div>
              <h3>$2.5M+</h3>
              <p>Total Prize Money Awarded</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="sports-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready for Your Next Challenge?</h2>
            <p>
              Join thousands of athletes who have elevated their game with Sportshun. 
              Find events, connect with coaches, and track your progress all in one place.
            </p>
            <div className="cta-buttons">
              <button className="btn btn-primary btn-large">Create Free Account</button>
              <button className="btn btn-outline btn-large">Browse Events</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Sports;