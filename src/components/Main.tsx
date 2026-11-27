import React from "react";
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import '../assets/styles/Main.scss';

function Main() {

  return (
    <div className="container">
      <div className="about-section">
        <div className="image-wrapper">
          <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" alt="Vijay G" />
        </div>
        <div className="content">
          <div className="social_icons">
            <a href="https://www.linkedin.com/in/vijayg-dev" target="_blank" rel="noreferrer" title="LinkedIn"><LinkedInIcon/></a>
            <a href="mailto:vijay22rago22@gmail.com" target="_blank" rel="noreferrer" title="Email"><EmailIcon/></a>
            <a href="tel:+919025413325" target="_blank" rel="noreferrer" title="Phone"><PhoneIcon/></a>
          </div>
          <h1>Vijay G</h1>
          <p>AI Developer & Python Backend Engineer</p>
          <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', gap: '8px', color: '#e0e0e0', fontSize: '1.1rem' }}>
            <LocationOnIcon fontSize="small" />
            <span>Salem, Tamil Nadu, India</span>
          </div>

          <div className="mobile_social_icons">
            <a href="https://www.linkedin.com/in/vijayg-dev" target="_blank" rel="noreferrer"><LinkedInIcon/></a>
            <a href="mailto:vijay22rago22@gmail.com" target="_blank" rel="noreferrer"><EmailIcon/></a>
            <a href="tel:+919025413325" target="_blank" rel="noreferrer"><PhoneIcon/></a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;
