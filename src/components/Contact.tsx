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

  const handleSubmit = (e: React.FormEvent) => {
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

          <div className="contact-info-pills">
            <a href="mailto:vijay22rago22@gmail.com" className="info-pill" title="Send Email">
              <EmailIcon /> vijay22rago22@gmail.com
            </a>
            <a href="tel:+919025413325" className="info-pill" title="Call">
              <PhoneIcon /> +91-9025413325
            </a>
            <a href="https://www.linkedin.com/in/vijayg-dev" target="_blank" rel="noreferrer" className="info-pill" title="LinkedIn Profile">
              <LinkedInIcon /> linkedin.com/in/vijayg-dev
            </a>
            <div className="info-pill">
              <LocationOnIcon /> Salem, Tamil Nadu, India
            </div>
          </div>

          <Box
            component="form"
            noValidate
            autoComplete="off"
            className="contact-form"
            onSubmit={handleSubmit}
          >
            <div className="form-flex">
              <TextField
                required
                id="contact-name"
                label="Your Name"
                placeholder="e.g. John Doe"
                InputLabelProps={{ shrink: true }}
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
                id="contact-email"
                label="Email / Phone"
                placeholder="e.g. john@example.com or +91..."
                InputLabelProps={{ shrink: true }}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError(false);
                }}
                error={emailError}
                helperText={emailError ? "Please enter your email or phone" : ""}
              />
            </div>
            <TextField
              required
              id="contact-message"
              label="Message"
              placeholder="Hi Vijay, I'd like to talk about an AI / Backend project..."
              InputLabelProps={{ shrink: true }}
              multiline
              rows={5}
              className="body-form"
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (messageError) setMessageError(false);
              }}
              error={messageError}
              helperText={messageError ? "Please enter your message" : ""}
            />
            <div className="submit-btn-wrapper">
              <Button
                type="submit"
                variant="contained"
                className="submit-btn"
                endIcon={<SendIcon />}
                onClick={handleSubmit}
              >
                Send Message
              </Button>
            </div>
            {submitted && (
              <div className="submission-success">
                ✓ Opening your email client to send the pre-filled inquiry directly to Vijay G!
              </div>
            )}
          </Box>
        </div>
      </div>
    </div>
  );
}

export default Contact;
