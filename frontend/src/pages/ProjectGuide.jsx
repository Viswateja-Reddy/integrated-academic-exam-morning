import React from 'react';
import { Link } from 'react-router-dom';
import './ProjectGuide.css';

const domains = [
  {
    id: 'web-development',
    name: 'Web Development',
    description: 'Build dynamic and responsive web applications'
  },
  {
    id: 'cloud-computing',
    name: 'Cloud Computing',
    description: 'Leverage cloud infrastructure for scalable solutions'
  },
  {
    id: 'ai-ml',
    name: 'Artificial Intelligence & Machine Learning',
    description: 'Implement intelligent systems and predictive models'
  },
  {
    id: 'iot',
    name: 'Internet of Things (IoT)',
    description: 'Connect and automate devices in smart environments'
  },
  {
    id: 'cyber-security',
    name: 'Cyber Security',
    description: 'Secure systems and protect against digital threats'
  },
  {
    id: 'data-science',
    name: 'Data Science & Analytics',
    description: 'Extract insights from complex data sets'
  },
  {
    id: 'mobile-app',
    name: 'Mobile App Development',
    description: 'Create cross-platform mobile applications'
  },
  {
    id: 'blockchain',
    name: 'Blockchain',
    description: 'Build decentralized and secure applications'
  },
  {
    id: 'devops',
    name: 'DevOps',
    description: 'Streamline development and deployment processes'
  },
  {
    id: 'ar-vr',
    name: 'AR / VR',
    description: 'Develop immersive augmented and virtual reality experiences'
  }
];

const ProjectGuide = () => {
  return (
    <div className="project-guide-container">
      <div className="quote-section">
        <blockquote className="motivational-quote">
          {/* "Projects turn ideas into impact." */}
        </blockquote>
      </div>

      <div className="domains-grid">
        {domains.map((domain) => (
          <Link 
            to={`/project-domains/${domain.id}`} 
            key={domain.id}
            className="domain-card"
            aria-label={`Explore ${domain.name}`}
          >
            <h2 className="domain-name">{domain.name}</h2>
            <p className="domain-description">{domain.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ProjectGuide;
