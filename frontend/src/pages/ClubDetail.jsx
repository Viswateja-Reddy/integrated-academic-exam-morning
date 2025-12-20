import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../index.css';
import './ClubDetail.css';


const clubData = {
  came: {
    name: 'CAME Club',
    about: 'CAME Club at MLR Institute of Technology stands as the heartbeat of the campus’s cultural ecosystem, bringing together students who are passionate about creativity, performance, and artistic expression. As the primary cultural club of MLRIT, CAME Club provides a vibrant platform for dance, music, drama, and diverse performing arts, encouraging students to explore their talents beyond academics. The club plays a pivotal role in organizing and leading cultural segments for major college events, festivals, and celebrations, ensuring that every occasion reflects energy, inclusivity, and artistic excellence. Through regular practices, auditions, workshops, and stage performances, CAME Club nurtures confidence, teamwork, and leadership while giving students real exposure to live audiences and competitive environments. It also actively represents MLRIT in inter-college cultural competitions, showcasing the institute’s talent on broader platforms. By fostering creativity, discipline, and collaboration, CAME Club not only enriches campus life but also creates lasting experiences and memories, making it an integral part of the student journey at MLRIT.',
    knownFor: [
      'Leading cultural performances during major college events and festivals',
      'Annual cultural fest',
      'Excellence in dance, music, and stage performances',
      'Identifying, nurturing, and showcasing student artistic talent',
      'Organizing well-coordinated cultural programs with high energy and professionalism',
      'Representing MLRIT in inter-college cultural competitions',
      'Promoting creativity, confidence, teamwork, and stage presence among students',
      'Talent shows and competitions',
      'Traditional and contemporary dance performances',
      'Music and singing events',
      'Drama and theatrical productions'
    ],
    gallery: [
      '/images/came/1.jfif',
      '/images/came/2.jfif',
      '/images/came/1.jfif',
      '/images/came/2.jfif',
      '/images/came/1.jfif',
      '/images/came/2.jfif'
    ]
  },
  scope: {
    name: 'SCOPE Club',
    about: 'The SCOPE Club at MLRIT is a prominent technical student body focused on strengthening practical, industry-aligned skills among students. It functions as a platform where learners move beyond classroom theory and gain exposure to real-world technologies through hands-on engagement.',
    knownFor: [
      'Annual hackathons and coding competitions',
      'Technical workshops and webinars',
      'Guest lectures from industry experts',
      'Open source contributions',
      'Coding bootcamps and training sessions'
    ],
    gallery: [
      '/images/came/scope_logo.png',
      '/images/came/scope_logo_2.jfif',
      '/images/came/1.jfif',
      '/images/came/2.jfif',
      '/images/came/1.jfif',
      '/images/came/2.jfif'
    ]
  },
  nss: {
    name: 'NSS Club',
    about: 'The National Service Scheme (NSS) unit of MLRIT is committed to social service and community development. We organize various activities to create social awareness and contribute to the betterment of society.',
    knownFor: [
      'Blood donation camps',
      'Tree plantation drives',
      'Community service activities',
      'Health and hygiene awareness programs',
      'Rural development initiatives'
    ],
    gallery: Array(6).fill('https://via.placeholder.com/300x200?text=NSS+Event')
  }
};

const ClubDetail = () => {
  const { clubName } = useParams();
  const navigate = useNavigate();
  const club = clubData[clubName] || clubData.came; // Default to CAME if club not found

  if (!club) {
    return (
      <div className="club-detail">
        <div className="container">
          <h1>Club not found</h1>
          <button onClick={() => navigate('/clubs')} className="secondary-button">
            Back to Clubs
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="club-detail">
      <div className="container">
        <button 
          onClick={() => navigate(-1)} 
          className="back-button"
        >
          ← Back to Clubs
        </button>
        
        <h1>{club.name}</h1>
        
        <section className="about-section">
          <h2>About the Club</h2>
          <p>{club.about}</p>
        </section>
        
        <section className="known-for">
          <h2>What This Club Is Known For</h2>
          <ul>
            {club.knownFor.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </section>
        
        <section className="gallery">
          <h2>Gallery</h2>
          <div className="gallery-grid">
            {club.gallery.map((img, index) => (
              <div key={index} className="gallery-item">
                <img src={img} alt={`${club.name} event ${index + 1}`} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ClubDetail;
