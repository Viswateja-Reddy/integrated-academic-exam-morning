import React from 'react';
import { useParams, Link } from 'react-router-dom';
import './DomainProjects.css';

const domainProjects = {
  "web-development": [
    {
      title: "Online Examination System",
      description: "Web-based platform for conducting and managing examinations."
    },
    {
      title: "College Event Management System",
      description: "System to manage college events and registrations."
    }
  ],
  "cloud-computing": [
    {
      title: "Cloud-Based File Storage",
      description: "Secure file storage system using cloud infrastructure."
    },
    {
      title: "Auto-Scaling Web Application",
      description: "Application that scales automatically based on traffic."
    }
  ],
  "ai-ml": [
    {
      title: "Student Performance Predictor",
      description: "ML model to predict student academic performance."
    },
    {
      title: "Chatbot for Academic Assistance",
      description: "AI chatbot to answer academic queries."
    }
  ],
  "iot": [
    {
      title: "Smart Home Automation",
      description: "IoT-based system to automate home appliances."
    },
    {
      title: "Smart Attendance System",
      description: "RFID-based attendance monitoring system."
    }
  ],
  "cyber-security": [
    {
      title: "Phishing Detection System",
      description: "System to detect phishing websites and emails."
    },
    {
      title: "Secure Login System",
      description: "Multi-factor authentication system."
    }
  ],
  "data-science": [
    {
      title: "Exam Result Analysis Dashboard",
      description: "Dashboard to analyze student exam performance."
    },
    {
      title: "Attendance Analytics System",
      description: "System to visualize attendance trends."
    }
  ],
  "mobile-app": [
    {
      title: "College Companion App",
      description: "Mobile app for college notifications and updates."
    },
    {
      title: "Student Planner App",
      description: "App to manage schedules and reminders."
    }
  ],
  "blockchain": [
    {
      title: "Blockchain-Based Certificate Verification",
      description: "Secure verification of academic certificates."
    },
    {
      title: "Decentralized Voting System",
      description: "Blockchain-powered voting platform."
    }
  ],
  "devops": [
    {
      title: "CI/CD Pipeline Automation",
      description: "Automated build and deployment pipeline."
    },
    {
      title: "Infrastructure Monitoring System",
      description: "Monitor servers and applications."
    }
  ],
  "ar-vr": [
    {
      title: "Virtual Campus Tour",
      description: "VR-based campus exploration."
    },
    {
      title: "AR Learning Application",
      description: "AR app for interactive learning."
    }
  ]
};

const domainTitles = {
  'web-development': 'Web Development',
  'cloud-computing': 'Cloud Computing',
  'ai-ml': 'Artificial Intelligence & Machine Learning',
  'iot': 'Internet of Things (IoT)',
  'cyber-security': 'Cyber Security',
  'data-science': 'Data Science & Analytics',
  'mobile-app': 'Mobile App Development',
  'blockchain': 'Blockchain',
  'devops': 'DevOps',
  'ar-vr': 'AR / VR'
};

const DomainProjects = () => {
  const { domain } = useParams();
  const projects = domainProjects[domain] || [];
  const domainName = domainTitles[domain] || 'Selected Domain';

  return (
    <div className="domain-projects-container">
      <h1>{domainName} Project Ideas</h1>
      <Link to="/project-guide" className="back-link">
        ← Back to Domains
      </Link>
      
      {projects.length > 0 ? (
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-projects">
          <p>No projects available for this domain.</p>
        </div>
      )}
    </div>
  );
};

export default DomainProjects;
