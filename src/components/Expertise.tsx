import React from "react";
import '@fortawesome/free-regular-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPython, faDocker, faAws } from '@fortawesome/free-brands-svg-icons';
import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';

const labelsFirst = [
    "Python",
    "OpenAI",
    "Google Gemini",
    "RAG",
    "AI Agents",
    "Prompt Engineering",
    "Twilio Voice",
    "WebSockets",
    "Reply Classification"
];

const labelsSecond = [
    "FastAPI",
    "REST APIs",
    "PostgreSQL",
    "MySQL",
    "SQL",
    "Docker",
    "Linux Basics",
    "Apollo.io",
    "SalesRobot",
    "Saleshandy",
    "Tally Integration"
];

const labelsThird = [
    "AWS (EC2, ECS, S3)",
    "AWS RDS & IAM",
    "CloudTrail",
    "Azure VMs",
    "Scikit-Learn",
    "Pandas",
    "NumPy",
    "Matplotlib",
    "Linear Regression",
    "KNN",
    "Naive Bayes"
];

function Expertise() {
    return (
    <div className="container" id="expertise">
        <div className="skills-container">
            <h1>Expertise</h1>
            <div className="skills-grid">
                <div className="skill">
                    <FontAwesomeIcon icon={faPython as any} size="3x"/>
                    <h3>AI & Automation</h3>
                    <p>Hands-on experience developing LLM-driven applications, RAG pipelines, autonomous AI agents, prompt engineering, and intelligent reply classification systems using OpenAI and Google Gemini.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsFirst.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faDocker as any} size="3x"/>
                    <h3>Backend & Databases</h3>
                    <p>Experienced in designing production-ready RESTful APIs with FastAPI, relational databases (PostgreSQL, MySQL), ERP business systems, CRM workflows, and multi-channel outreach automation.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsSecond.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faAws as any} size="3x"/>
                    <h3>Cloud & Machine Learning</h3>
                    <p>Proficient in configuring and managing cloud infrastructure on AWS (EC2, S3, IAM, CloudTrail) and Azure Virtual Machines, coupled with data science pipelines using Scikit-Learn, Pandas, and NumPy.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsThird.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
    );
}

export default Expertise;
