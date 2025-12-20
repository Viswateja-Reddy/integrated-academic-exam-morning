import React from 'react';
import { Link } from 'react-router-dom';
import '../index.css';
import './StudyMaterials.css';

const StudyMaterials = () => {
  // Sample data for study materials
  const studyMaterials = [
    {
      subject: "Data Structures",
      materialType: "Notes",
      description: "Unit-wise study notes covering all topics",
      file: "Data Structures through Java.pdf"
    },
    {
      subject: "Operating Systems",
      materialType: "Slides",
      description: "Lecture presentation slides with examples",
      file: "Data Structures through Java.pdf"
    },
    {
      subject: "Database Management",
      materialType: "Reference",
      description: "Important concepts and SQL queries",
      file: "Data Structures through Java.pdf"
    },
    {
      subject: "Computer Networks",
      materialType: "Notes",
      description: "Complete network protocols and layers",
      file: "Data Structures through Java.pdf"
    },
    {
      subject: "Algorithms",
      materialType: "Reference",
      description: "Common algorithms and complexity analysis",
      file: "Data Structures through Java.pdf"
    },
    {
      subject: "Software Engineering",
      materialType: "Slides",
      description: "SDLC and project management methodologies",
      file: "Data Structures through Java.pdf"
    },
    {
      subject: "Engineering Chemistry",
      materialType: "Notes",
      description: "Unit-wise study notes covering all topics",
      file: "Data Structures through Java.pdf"
    },
    {
      subject: "Numerical methods",
      materialType: "Slides",
      description: "Lecture presentation slides with examples",
      file: "Data Structures through Java.pdf"
    },
    {
      subject: "SQL",
      materialType: "Reference",
      description: "Important concepts and SQL queries",
      file: "Data Structures through Java.pdf"
    },
    {
      subject: "Applied Physics",
      materialType: "Notes",
      description: "Complete network protocols and layers",
      file: "Data Structures through Java.pdf"
    },
    {
      subject: "Electronic Devices and Applications",
      materialType: "Reference",
      description: "Common algorithms and complexity analysis",
      file: "Data Structures through Java.pdf"
    },
    {
      subject: "Cloud and DevOps",
      materialType: "Slides",
      description: "SDLC and project management methodologies",
      file: "Data Structures through Java.pdf"
    },
    {
      subject: "Automata and Compiler Design",
      materialType: "Notes",
      description: "Unit-wise study notes covering all topics",
      file: "Data Structures through Java.pdf"
    },
    {
      subject: "Machine Learning",
      materialType: "Slides",
      description: "Lecture presentation slides with examples",
      file: "Data Structures through Java.pdf"
    },
    {
      subject: "Artificial Intelligence",
      materialType: "Reference",
      description: "Important concepts and SQL queries",
      file: "Data Structures through Java.pdf"
    },
    {
      subject: "Computer Networks",
      materialType: "Notes",
      description: "Complete network protocols and layers",
      file: "Data Structures through Java.pdf"
    },
    {
      subject: "Cyber Security",
      materialType: "Reference",
      description: "Common algorithms and complexity analysis",
      file: "Data Structures through Java.pdf"
    },
    {
      subject: "Linear Algebra",
      materialType: "Slides",
      description: "SDLC and project management methodologies",
      file: "Data Structures through Java.pdf"
    }
  ];

  return (
    <div className="container">
      <div className="page-header">
        <h1>Study Materials</h1>
        <p>Access and download study materials for your courses</p>
      </div>

      <div className="materials-container">
        {studyMaterials.map((material, index) => (
          <div key={index} className="material-card">
            <div className="material-info">
              <h3>{material.subject}</h3>
              <div className="material-meta">
                <span><strong>Type:</strong> {material.materialType}</span>
                <span><strong>Description:</strong> {material.description}</span>
              </div>
            </div>
            <a 
              href={`/study-materials/${material.file}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="primary-button"
            >
              Open
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudyMaterials;
