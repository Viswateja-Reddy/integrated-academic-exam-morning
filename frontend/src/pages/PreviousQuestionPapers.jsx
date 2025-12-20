import React from 'react';
import { Link } from 'react-router-dom';
import '../index.css';
import './PreviousQuestionPapers.css';

const PreviousQuestionPapers = () => {
  // Sample data for question papers
  const questionPapers = [
    {
      subject: "Data Structures",
      year: "2023",
      examType: "End Semester",
      file: "Problem-Statements.pdf"
    },
    {
      subject: "Operating Systems",
      year: "2022",
      examType: "Mid Exam",
      file: "Problem-Statements.pdf"
    },
    {
      subject: "Database Management Systems",
      year: "2023",
      examType: "Mid Exam",
      file: "Problem-Statements.pdf"
    },
    {
      subject: "Computer Networks",
      year: "2022",
      examType: "End Semester",
      file: "Problem-Statements.pdf"
    },
    {
      subject: "Data Structures",
      year: "2023",
      examType: "End Semester",
      file: "Problem-Statements.pdf"
    },
    {
      subject: "Operating Systems",
      year: "2022",
      examType: "Mid Exam",
      file: "Problem-Statements.pdf"
    },
    {
      subject: "Database Management Systems",
      year: "2023",
      examType: "Mid Exam",
      file: "Problem-Statements.pdf"
    },
    {
      subject: "Computer Networks",
      year: "2022",
      examType: "End Semester",
      file: "Problem-Statements.pdf"
    },
    {
      subject: "Data Structures",
      year: "2023",
      examType: "End Semester",
      file: "Problem-Statements.pdf"
    },
    {
      subject: "Operating Systems",
      year: "2022",
      examType: "Mid Exam",
      file: "Problem-Statements.pdf"
    },
    {
      subject: "Database Management Systems",
      year: "2023",
      examType: "Mid Exam",
      file: "Problem-Statements.pdf"
    },
    {
      subject: "Computer Networks",
      year: "2022",
      examType: "End Semester",
      file: "Problem-Statements.pdf"
    },
    {
      subject: "Data Structures",
      year: "2023",
      examType: "End Semester",
      file: "Problem-Statements.pdf"
    },
    {
      subject: "Operating Systems",
      year: "2022",
      examType: "Mid Exam",
      file: "Problem-Statements.pdf"
    },
    {
      subject: "Database Management Systems",
      year: "2023",
      examType: "Mid Exam",
      file: "Problem-Statements.pdf"
    },
    {
      subject: "Computer Networks",
      year: "2022",
      examType: "End Semester",
      file: "Problem-Statements.pdf"
    }
  ];

  return (
    <div className="container">
      <div className="page-header">
        <h1>Previous Year Question Papers</h1>
        <p>Access question papers from previous semesters for your reference.</p>
      </div>

      <div className="papers-container">
        {questionPapers.map((paper, index) => (
          <div key={index} className="paper-card">
            <div className="paper-info">
              <h3>{paper.subject}</h3>
              <div className="paper-meta">
                <span>Year: {paper.year}</span>
                <span>Type: {paper.examType}</span>
              </div>
            </div>
            <a 
              href={`/question-papers/${paper.file}`}
              target="_blank"
              rel="noopener noreferrer"
              className="primary-button"
              aria-label={`View ${paper.subject} ${paper.year} ${paper.examType} paper`}
            >
              View PDF
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PreviousQuestionPapers;
