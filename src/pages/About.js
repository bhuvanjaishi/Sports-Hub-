import React, { useState, useEffect } from 'react';
import '../App.css';

const About = () => {
  const [activeValue, setActiveValue] = useState(0);
  const [milestones, setMilestones] = useState([]);

  useEffect(() => {
    // Company milestones
    const companyMilestones = [
      {
        year: '2015',
        title: 'Foundation',
        description: 'Sportshun was founded by professional hunters who saw a gap in quality gear market.',
        icon: '🏁'
      },
      {
        year: '2017',
        title: 'First Product Line',
        description: 'Launched our signature archery equipment line, quickly becoming industry favorite.',
        icon: '🎯'
      },
      {
        year: '2019',
        title: 'Community Launch',
        description: 'Started the Sportshun Pro Community with 500 founding members.',
        icon: '👥'
      },
      {
        year: '2021',
        title: 'International Expansion',
        description: 'Expanded operations to Europe and Asia with regional distribution centers.',
        icon: '🌍'
      },
      {
        year: '2023',
        title: 'Tech Innovation',
        description: 'Introduced Smart Hunting technology with IoT-enabled equipment.',
        icon: '🚀'
      },
      {
        year: '2024',
        title: 'Sustainability Initiative',
        description: 'Launched eco-friendly product line and conservation partnership program.',
        icon: '♻️'
      }
    ];

    setMilestones(companyMilestones);
  }, []);

  const teamMembers = [
    {
      id: 1,
      name: 'Marcus Thorne',
      role: 'Founder & CEO',
      bio: 'Former professional archer with 15+ years hunting experience. Olympic bronze medalist.',
      image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&h=400&fit=crop',
      expertise: ['Archery', 'Strategy', 'Conservation'],
      social: { linkedin: '#', twitter: '#' }
    },
    {
      id: 2,
      name: 'Sarah Chen',
      role: 'Head of Product Design',
      bio: 'Industrial designer with focus on ergonomics and performance. Previously at Patagonia.',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
      expertise: ['Ergonomics', 'Materials', 'Innovation'],
      social: { linkedin: '#', twitter: '#' }
    },
    {
      id: 3,
      name: 'James "Tracker" Wilson',
      role: 'Lead Hunting Specialist',
      bio: 'Wilderness survival expert and former military scout. Author of 3 bestselling hunting guides.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      expertise: ['Tracking', 'Survival', 'Training'],
      social: { linkedin: '#', twitter: '#' }
    },
    {
      id: 4,
      name: 'Dr. Elena Rodriguez',
      role: 'Sustainability Director',
      bio: 'Environmental scientist focused on sustainable hunting practices and wildlife conservation.',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
      expertise: ['Conservation', 'Ecology', 'Sustainability'],
      social: { linkedin: '#', twitter: '#' }
    }
  ];

  const coreValues = [
    {
      id: 1,
      title: 'Precision & Performance',
      description: 'Every product undergoes rigorous testing to ensure peak performance in real-world conditions.',
      icon: '🎯',
      color: '#667eea'
    },
    {
      id: 2,
      title: 'Sustainability',
      description: 'We commit to eco-friendly practices and support conservation efforts worldwide.',
      icon: '🌿',
      color: '#4CAF50'
    },
    {
      id: 3,
      title: 'Community First',
      description: 'Our community shapes our products. We listen, adapt, and grow together.',
      icon: '🤝',
      color: '#FF6B6B'
    },
    {
      id: 4,
      title: 'Innovation',
      description: 'Constantly pushing boundaries with cutting-edge technology and materials.',
      icon: '💡',
      color: '#FFC107'
    },
    {
      id: 5,
      title: 'Ethical Practices',
      description: 'Promoting responsible hunting and respect for wildlife and nature.',
      icon: '⚖️',
      color: '#9C27B0'
    },
    {
      id: 6,
      title: 'Education',
      description: 'Empowering hunters through knowledge sharing and skill development.',
      icon: '📚',
      color: '#2196F3'
    }
  ];

  const achievements = [
    { number: '15,000+', label: 'Professional Members' },
    { number: '92%', label: 'Customer Satisfaction' },
    { number: '45+', label: 'Countries Served' },
    { number: '3M+', label: 'Trees Planted' }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Precision Crafted for 
              <span className="highlight"> Champions</span>
            </h1>
            <p className="hero-subtitle">
              At Sportshun, we don't just sell gear—we cultivate excellence. 
              Every product is born from the field, tested by professionals, 
              and perfected for your success.
            </p>
            <div className="hero-stats">
              {achievements.map((achievement, index) => (
                <div key={index} className="hero-stat">
                  <h3>{achievement.number}</h3>
                  <p>{achievement.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="story-section">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2>Our Story</h2>
              <div className="story-paragraphs">
                <p>
                  Founded in 2015 by professional hunter Marcus Thorne, Sportshun began 
                  as a simple idea: create gear that professionals would actually use. 
                  After years of frustration with subpar equipment, we decided to build 
                  what we couldn't find.
                </p>
                <p>
                  What started in a garage workshop has grown into a global community 
                  of passionate hunters. Today, we combine traditional craftsmanship 
                  with modern technology to produce equipment that sets new standards 
                  in the industry.
                </p>
                <p>
                  Our mission extends beyond commerce. We're committed to preserving 
                  hunting traditions while innovating for the future, ensuring that 
                  generations to come can experience the thrill of the hunt.
                </p>
              </div>
            </div>
            <div className="story-image">
              <div className="image-frame">
                <img 
                  src="https://images.unsplash.com/photo-1559253664-ca249d4608c6?w=600&h=700&fit=crop" 
                  alt="Founder in workshop" 
                />
                <div className="image-badge">
                  <span className="badge-year">Since 2015</span>
                  <span className="badge-text">Crafting Excellence</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="timeline-section">
        <div className="container">
          <h2 className="section-title">Our Journey</h2>
          <div className="timeline">
            {milestones.map((milestone, index) => (
              <div key={index} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
                <div className="timeline-content">
                  <div className="timeline-year">{milestone.year}</div>
                  <div className="timeline-icon">{milestone.icon}</div>
                  <h3>{milestone.title}</h3>
                  <p>{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <h2 className="section-title">Our Core Values</h2>
          <div className="values-grid">
            {coreValues.map((value, index) => (
              <div 
                key={value.id}
                className={`value-card ${activeValue === index ? 'active' : ''}`}
                onMouseEnter={() => setActiveValue(index)}
                style={{ '--value-color': value.color }}
              >
                <div className="value-icon" style={{ backgroundColor: value.color }}>
                  {value.icon}
                </div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
                <div className="value-details">
                  <span className="value-number">0{index + 1}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Meet Our Leadership</h2>
            <p className="section-subtitle">
              Passionate experts dedicated to advancing the hunting community
            </p>
          </div>
          <div className="team-grid">
            {teamMembers.map((member) => (
              <div key={member.id} className="team-card">
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                  <div className="team-social">
                    <a href={member.social.linkedin}>LinkedIn</a>
                    <a href={member.social.twitter}>Twitter</a>
                  </div>
                </div>
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <p className="team-bio">{member.bio}</p>
                  <div className="team-expertise">
                    {member.expertise.map((skill, index) => (
                      <span key={index} className="expertise-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="container">
          <div className="mission-content">
            <div className="mission-text">
              <h2>Our Mission</h2>
              <p className="mission-statement">
                To empower hunters worldwide with superior equipment, education, 
                and community—fostering a culture of excellence, ethics, and 
                environmental stewardship.
              </p>
              <div className="mission-pillars">
                <div className="pillar">
                  <h4>Innovate</h4>
                  <p>Push technological boundaries</p>
                </div>
                <div className="pillar">
                  <h4>Educate</h4>
                  <p>Share knowledge and skills</p>
                </div>
                <div className="pillar">
                  <h4>Conserve</h4>
                  <p>Protect wildlife habitats</p>
                </div>
                <div className="pillar">
                  <h4>Inspire</h4>
                  <p>Cultivate next generation</p>
                </div>
              </div>
            </div>
            <div className="mission-image">
              <div className="quote-card">
                <div className="quote-icon">❝</div>
                <blockquote>
                  "The true hunt begins long before the shot—it begins with 
                  preparation, respect for nature, and the right equipment."
                </blockquote>
                <cite>— Marcus Thorne, Founder</cite>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Join Our Community</h2>
            <p>
              Whether you're a seasoned professional or just starting your journey, 
              Sportshun has a place for you. Let's elevate the sport together.
            </p>
            <div className="cta-buttons">
              <button className="btn btn-primary">Become a Member</button>
              <button className="btn btn-outline">View Career Opportunities</button>
              <button className="btn btn-outline">Partner With Us</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;