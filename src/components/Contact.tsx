import React, { useState } from 'react';
import '../assets/styles/Contact.scss';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import TextField from '@mui/material/TextField';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

function Contact() {

  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');

  const [nameError, setNameError] = useState<boolean>(false);
  const [emailError, setEmailError] = useState<boolean>(false);
  const [messageError, setMessageError] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: any) => {
    e.preventDefault();

    const isNameEmpty = name.trim() === '';
    const isEmailEmpty = email.trim() === '';
    const isMessageEmpty = message.trim() === '';

    setNameError(isNameEmpty);
    setEmailError(isEmailEmpty);
    setMessageError(isMessageEmpty);

    if (!isNameEmpty && !isEmailEmpty && !isMessageEmpty) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail / Phone: ${email}\n\nMessage:\n${message}`);
      window.location.href = `mailto:vijay22rago22@gmail.com?subject=${subject}&body=${body}`;
      setSubmitted(true);
    }
  };

  return (
    <div id="contact">
      <div className="items-container">
        <div className="contact_wrapper">
          <h1>Contact Me</h1>
          <p>Looking for an AI Developer, Python Backend Engineer, or workflow automation expert? Let's connect!</p>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '24px', margin: '20px 0 35px 0' }}>
            <a href="mailto:vijay22rago22@gmail.com" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#a0a0ff', textDecoration: 'none', fontSize: '1.05rem' }}>
              <EmailIcon fontSize="small"/> vijay22rago22@gmail.com
            </a>
            <a href="tel:+919025413325" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#a0a0ff', textDecoration: 'none', fontSize: '1.05rem' }}>
              <PhoneIcon fontSize="small"/> +91-9025413325
            </a>
            <a href="https://www.linkedin.com/in/vijayg-dev" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#a0a0ff', textDecoration: 'none', fontSize: '1.05rem' }}>
              <LinkedInIcon fontSize="small"/> linkedin.com/in/vijayg-dev
            </a>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#bbb', fontSize: '1.05rem' }}>
              <LocationOnIcon fontSize="small"/> Salem, Tamil Nadu
            </div>
          </div>

          <Box
            component="form"
            noValidate
            autoComplete="off"
            className='contact-form'
            onSubmit={handleSubmit}
          >
            <div className='form-flex'>
              <TextField
                required
                id="outlined-required-name"
                label="Your Name"
                placeholder="What's your name?"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (nameError) setNameError(false);
                }}
                error={nameError}
                helperText={nameError ? "Please enter your name" : ""}
              />
              <TextField
                required
                id="outlined-required-email"
                label="Email / Phone"
                placeholder="How can I reach you?"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError(false);
                }}
                error={emailError}
                helperText={emailError ? "Please enter your email or phone number" : ""}
              />
            </div>
            <TextField
              required
              id="outlined-multiline-static"
              label="Message"
              placeholder="Send me any inquiries, project details, or interview requests"
              multiline
              rows={6}
              className="body-form"
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (messageError) setMessageError(false);
              }}
              error={messageError}
              helperText={messageError ? "Please enter your message" : ""}
            />
            <Button variant="contained" endIcon={<SendIcon />} onClick={handleSubmit}>
              Send Message
            </Button>
            {submitted && (
              <p style={{ color: '#4caf50', marginTop: '15px' }}>Opening email client to send your message to Vijay G!</p>
            )}
          </Box>
        </div>
      </div>
    </div>
  );
}

export default Contact;
