import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../index.css';

const features = [
  {
    icon: '🔐',
    title: 'Role-Based Authentication',
    description: 'Secure access with role-specific dashboards and permissions.'
  },
  {
    icon: '🎫',
    title: 'Hall Ticket Generation',
    description: 'Automated hall ticket generation with QR codes for verification.'
  },
  {
    icon: '💺',
    title: 'Seating Allocation',
    description: 'Smart seating arrangements with conflict resolution.'
  },
  {
    icon: '🎉',
    title: 'Club Events & Approval',
    description: 'Manage and approve club events in one place.'
  }
];

const roles = [
  {
    name: 'Student',
    description: 'Access hall tickets, seating info, and event details.'
  },
  {
    name: 'Admin',
    description: 'Manage users, generate reports, and oversee operations.'
  },
  {
    name: 'Seating Manager',
    description: 'Handle seating arrangements and allocations.'
  },
  {
    name: 'Club Coordinator',
    description: 'Create and manage club events and activities.'
  }
];

const Landing = () => {
  return (
    <div className="landing-page">
{/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Integrated Academic & Examination Management System</h1>
            <p>Streamline your academic processes with our comprehensive platform designed for educational institutions.</p>
            <div className="hero-buttons">
              <a href="#features" className="primary-button">Explore Platform</a>
              <Link to="/login" className="secondary-button">Login</Link>
              <Link to="/clubs" className="secondary-button">Explore MLRIT Clubs</Link>
              <Link to="/voice-reminder" className="secondary-button" aria-label="Add Exam Voice Reminder">Add Exam Reminder</Link>
              <Link to="/previous-question-papers" className="secondary-button" aria-label="Previous Year Question Papers">Previous Year Question Papers</Link>
              <Link to="/study-materials" className="secondary-button" aria-label="Study Materials">Study Materials</Link>
              <Link to="/project-guide" className="secondary-button" aria-label="Project Guide">Project Guide</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="container">
          <h2>Our Integrated Platform</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Role Access Section */}
      <section className="role-access">
        <div className="container">
          <h2>Access Your Dashboard</h2>
          <div className="roles-grid">
            {roles.map((role, index) => (
              <div key={index} className="role-card">
                <h3>{role.name}</h3>
                <p>{role.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <h2>Ready to get started?</h2>
          <p>Join thousands of educational institutions managing their academic processes efficiently.</p>
          <Link to="/register" className="primary-button">Get Started Now</Link>
        </div>
      </section>

      {/* College Location Section */}
      <section className="college-location">
        <div className="container">
          <h2>Find us on Google Maps</h2>
          <p className="location-subtitle">College Location</p>
          <div className="map-container">
            <iframe 
              title="MLR Institute of Technology Location"
              src="https://www.google.com/maps?q=MLR%20Institute%20of%20Technology%20Dundigal%20Hyderabad&output=embed"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              aria-hidden="false"
              tabIndex="0">
            </iframe>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-form">
        <div className="container">
          <h2>Send Us Your Query</h2>
          <form onSubmit={(e) => {
            e.preventDefault();
            const name = e.target.name.value.trim();
            const email = e.target.email.value.trim();
            const message = e.target.message.value.trim();
            
            if (!name || !email || !message) {
              alert('Please fill in all required fields');
              return;
            }
            
            const subject = `Query from Website – ${name}`;
            const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0AQuery:%0D%0A${message}`;
            
            window.location.href = `mailto:viswateja5747@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
            
            // Show success message
            const successMsg = document.createElement('div');
            successMsg.className = 'success-message';
            successMsg.textContent = 'Your query is ready to be sent via email.';
            e.target.appendChild(successMsg);
            
            // Clear form
            e.target.reset();
            
            // Remove success message after 5 seconds
            setTimeout(() => {
              successMsg.remove();
            }, 5000);
          }}>
            <div className="form-group">
              <label htmlFor="name">Name *</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                required 
                aria-required="true"
                aria-label="Your name"
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                required 
                aria-required="true"
                aria-label="Your email address"
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Your Query *</label>
              <textarea 
                id="message" 
                name="message" 
                rows="5" 
                required 
                aria-required="true"
                aria-label="Your query"
              ></textarea>
            </div>
            <button type="submit" className="primary-button" aria-label="Send your query">
              Send Query
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="container">
          <p>© 2025 EduManage Pro. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;

