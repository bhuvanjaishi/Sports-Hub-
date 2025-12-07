import React, { useState, useEffect } from 'react';
import '../App.css';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [stats, setStats] = useState({
    members: 0,
    tournaments: 0,
    products: 0,
    successRate: 0
  });

  // Mock data - in real app, fetch from API
  useEffect(() => {
    // Featured products
    const products = [
      {
        id: 1,
        name: 'Elite Compound Bow',
        category: 'Archery',
        price: 899.99,
        image: 'https://elitearchery.com/cdn/shop/files/Artus-bow-Edge_720x.png?v=1729605202',
        rating: 4.8
      },
      {
        id: 2,
        name: 'Professional Hunting Vest',
        category: 'Apparel',
        price: 149.99,
        image: 'https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?w=400&h=300&fit=crop',
        rating: 4.6
      },
      {
        id: 3,
        name: 'GPS Hunting Watch',
        category: 'Electronics',
        price: 329.99,
        image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&h=300&fit=crop',
        rating: 4.9
      },
      {
        id: 4,
        name: 'Premium Rifle Scope',
        category: 'Optics',
        price: 749.99,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTz0XU9s48rw7tWABs-MzOa-FM4aqxaVb1nbQ&s',
        rating: 4.7
      }
    ];

    setFeaturedProducts(products);
    
    // Animate stats
    const timer = setTimeout(() => {
      setStats({
        members: 12500,
        tournaments: 342,
        products: 1560,
        successRate: 92
      });
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const categories = [
    { name: 'Archery', icon: '🎯', count: 245 },
    { name: 'Firearms', icon: '🔫', count: 189 },
    { name: 'Optics', icon: '🔭', count: 156 },
    { name: 'Apparel', icon: '👕', count: 312 },
    { name: 'Accessories', icon: '🎒', count: 478 },
    { name: 'Training', icon: '🏋️', count: 89 }
  ];

  const upcomingEvents = [
    { id: 1, title: 'National Archery Championship', date: '2024-03-15', location: 'Denver, CO' },
    { id: 2, title: 'Western Hunting Expo', date: '2024-04-22', location: 'Salt Lake City, UT' },
    { id: 3, title: 'Precision Shooting Workshop', date: '2024-05-10', location: 'Phoenix, AZ' }
  ];

  return (
    <div className="sportshun-home">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="title-line">PRECISION</span>
            <span className="title-line">PERFORMANCE</span>
            <span className="title-line">PASSION</span>
          </h1>
          <p className="hero-subtitle">
            Elevate Your Hunting Experience with Professional Gear & Community
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary">Shop Now</button>
            <button className="btn btn-secondary">Join Community</button>
          </div>
        </div>
        <div className="hero-image">
          <div className="image-overlay">
            <div className="stat-card">
              <h3>92%</h3>
              <p>Member Success Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {Object.entries(stats).map(([key, value]) => (
              <div key={key} className="stat-item">
                <h3 className="stat-number">{value.toLocaleString()}{key === 'successRate' ? '%' : '+'}</h3>
                <p className="stat-label">
                  {key === 'members' && 'Active Members'}
                  {key === 'tournaments' && 'Tournaments'}
                  {key === 'products' && 'Quality Products'}
                  {key === 'successRate' && 'Success Rate'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <h2 className="section-title">Shop by Category</h2>
          <div className="categories-grid">
            {categories.map((category) => (
              <div key={category.name} className="category-card">
                <div className="category-icon">{category.icon}</div>
                <h3>{category.name}</h3>
                <p>{category.count} Products</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Gear</h2>
            <a href="/shop" className="view-all">View All →</a>
          </div>
          <div className="products-grid">
            {featuredProducts.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  <span className="product-category">{product.category}</span>
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <div className="product-rating">
                    {'★'.repeat(Math.floor(product.rating))}
                    <span className="rating-value">{product.rating}</span>
                  </div>
                  <div className="product-price">${product.price.toFixed(2)}</div>
                  <button className="btn btn-add-to-cart">Add to Cart</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="events-section">
        <div className="container">
          <h2 className="section-title">Upcoming Events</h2>
          <div className="events-list">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="event-card">
                <div className="event-date">
                  <span className="date-month">MAR</span>
                  <span className="date-day">15</span>
                </div>
                <div className="event-info">
                  <h3>{event.title}</h3>
                  <p className="event-location">📍 {event.location}</p>
                  <button className="btn btn-outline">Register Now</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Elevate Your Game?</h2>
            <p>Join thousands of professional hunters who trust Sportshun for their gear and training needs.</p>
            <div className="cta-buttons">
              <button className="btn btn-primary btn-large">Start Free Trial</button>
              <button className="btn btn-outline btn-large">Book Consultation</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;