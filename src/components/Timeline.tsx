import React from "react";
import '@fortawesome/free-regular-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase, faGraduationCap, faCertificate } from '@fortawesome/free-solid-svg-icons';
import { VerticalTimeline, VerticalTimelineElement }  from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import '../assets/styles/Timeline.scss';

function Timeline() {
  return (
    <div id="history">
      <div className="items-container">
        <h1>Career & Education</h1>
        <VerticalTimeline>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            contentStyle={{ background: 'white', color: 'rgb(39, 40, 34)' }}
            contentArrowStyle={{ borderRight: '7px solid white' }}
            date="Apr 2026 - Nov 2026"
            iconStyle={{ background: '#5000ca', color: '#fff' }}
            icon={<FontAwesomeIcon icon={faBriefcase as any} />}
          >
            <h3 className="vertical-timeline-element-title">AI Developer Trainee</h3>
            <h4 className="vertical-timeline-element-subtitle">Adople AI Ventures, Salem</h4>
            <p>
              Developed and integrated AI-powered backend services and automation workflows using Python, FastAPI, REST APIs, and PostgreSQL. Built GTM multi-channel outreach platforms (Apollo.io, Twilio, SalesRobot), real-time RAG telecalling agents with WebSockets, and enterprise ERP chatbots.
            </p>
          </VerticalTimelineElement>

          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="Feb 2026"
            iconStyle={{ background: '#5000ca', color: '#fff' }}
            icon={<FontAwesomeIcon icon={faBriefcase as any} />}
          >
            <h3 className="vertical-timeline-element-title">Python Intern</h3>
            <h4 className="vertical-timeline-element-subtitle">Livewire, Salem</h4>
            <p>
              Designed and developed a modular Python chatbot with external API integration; supported backend testing, debugging, user-input workflows, and Git-based version control.
            </p>
          </VerticalTimelineElement>

          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="2022 - 2025"
            iconStyle={{ background: '#5000ca', color: '#fff' }}
            icon={<FontAwesomeIcon icon={faGraduationCap as any} />}
          >
            <h3 className="vertical-timeline-element-title">B.Sc. Computer Science</h3>
            <h4 className="vertical-timeline-element-subtitle">Govt Arts & Science College, Edappadi (Periyar University)</h4>
            <p>
              Graduated with CGPA: 6.54. Comprehensive coursework in Computer Science, software development, algorithms, relational databases, and data structures.
            </p>
          </VerticalTimelineElement>

          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="Certifications"
            iconStyle={{ background: '#5000ca', color: '#fff' }}
            icon={<FontAwesomeIcon icon={faCertificate as any} />}
          >
            <h3 className="vertical-timeline-element-title">Professional Certifications</h3>
            <h4 className="vertical-timeline-element-subtitle">AWS & Data Science</h4>
            <p>
              • AWS Cloud Practitioner — TNSDC re/Start Program (EC2, S3, IAM, RDS)<br/>
              • Data Science Certification — Livewire<br/>
              • Python Programming Internship — Livewire (Hands-on API architecture)
            </p>
          </VerticalTimelineElement>
        </VerticalTimeline>
      </div>
    </div>
  );
}

export default Timeline;
