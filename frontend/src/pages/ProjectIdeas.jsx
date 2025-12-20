import React from 'react';
import { useParams, Link } from 'react-router-dom';
import '../styles/ProjectIdeas.css';

const projectIdeas = {
  'web-development': [
    {
      title: 'Online Examination Portal',
      description: 'A web platform to manage exams, results, and evaluations.'
    },
    {
      title: 'College Event Management System',
      description: 'System to manage and register college events.'
    },
    {
      title: 'E-Learning Platform',
      description: 'Interactive platform for online courses and learning materials.'
    }
  ],
  'cloud-computing': [
    {
      title: 'Cloud-Based File Storage System',
      description: 'Secure file storage using cloud infrastructure.'
    },
    {
      title: 'Auto-Scaling Web Application',
      description: 'Web app that scales automatically based on traffic.'
    },
    {
      title: 'Serverless Chat Application',
      description: 'Real-time chat using serverless architecture.'
    }
  ],
  'ai-ml': [
    {
      title: 'Fake News Detector',
      description: 'AI model to detect and flag potentially fake news articles.'
    },
    {
      title: 'Personalized Learning Assistant',
      description: 'AI tutor that adapts to individual learning styles.'
    }
  ],
  'iot': [
    {
      title: 'Smart Home Automation',
      description: 'Control home appliances remotely using IoT.'
    },
    {
      title: 'Smart Agriculture System',
      description: 'Monitor and control farm conditions using sensors.'
    }
  ],
  'cyber-security': [
    {
      title: 'Password Manager',
      description: 'Secure storage and generation of passwords.'
    },
    {
      title: 'Network Intrusion Detection',
      description: 'System to detect and prevent network attacks.'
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

const ProjectIdeas = () => {
  const { domainId } = useParams();
  const ideas = projectIdeas[domainId] || [];
  const domainName = domainTitles[domainId] || 'Selected Domain';

  if (ideas.length === 0) {
    return (
      <div className="project-ideas-container">
        <h1>No project ideas available for {domainName}</h1>
        <Link to="/project-domains" className="back-link">
          ← Back to Domains
        </Link>
      </div>
    );
  }

  return (
    <div className="project-ideas-container">
      <h1>{domainName} Project Ideas</h1>
      <Link to="/project-domains" className="back-link">
        ← Back to Domains
      </Link>
      
      <div className="ideas-grid">
        {ideas.map((idea, index) => (
          <div key={index} className="idea-card">
            <h3>{idea.title}</h3>
            <p>{idea.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectIdeas;
