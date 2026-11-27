import React from "react";
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import '../assets/styles/Footer.scss';

function Footer() {
  return (
    <footer>
      <div>
        <a href="https://www.linkedin.com/in/vijayg-dev" target="_blank" rel="noreferrer" title="LinkedIn"><LinkedInIcon/></a>
        <a href="mailto:vijay22rago22@gmail.com" target="_blank" rel="noreferrer" title="Email"><EmailIcon/></a>
        <a href="tel:+919025413325" target="_blank" rel="noreferrer" title="Phone"><PhoneIcon/></a>
      </div>
      <p>Designed & built by <a href="https://www.linkedin.com/in/vijayg-dev" target="_blank" rel="noreferrer">Vijay G</a> — AI Developer & Python Backend Engineer</p>
    </footer>
  );
}

export default Footer;
