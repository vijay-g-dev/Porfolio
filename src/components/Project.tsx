import React from "react";
import mock10 from '../assets/images/mock10.png';
import mock09 from '../assets/images/mock09.png';
import mock08 from '../assets/images/mock08.png';
import mock07 from '../assets/images/mock07.png';
import mock06 from '../assets/images/mock06.png';
import mock05 from '../assets/images/mock05.png';
import '../assets/styles/Project.scss';

function Project() {
    return(
    <div className="projects-container" id="projects">
        <h1>Featured Projects</h1>
        <div className="projects-grid">
            <div className="project">
                <img src={mock10} className="zoom" alt="GTM Outreach Automation & CRM" width="100%"/>
                <h2>GTM Outreach Automation & In-App CRM</h2>
                <p>Developed an AI-powered Go-To-Market application integrating Apollo.io, SalesRobot, Saleshandy, and Twilio for multi-channel outreach workflows across Email, LinkedIn, SMS, and WhatsApp. Features AI-assisted reply handling and automated follow-ups.</p>
            </div>
            <div className="project">
                <img src={mock09} className="zoom" alt="RAG-Based AI Telecalling Agent" width="100%"/>
                <h2>RAG-Based AI Telecalling Agent</h2>
                <p>Built a real-time AI telecalling agent using Twilio voice integration and WebSocket-based communication, incorporating Retrieval-Augmented Generation (RAG) to ground live voice responses dynamically in a knowledge base during calls.</p>
            </div>
            <div className="project">
                <img src={mock08} className="zoom" alt="Enterprise ERP & Chatbot" width="100%"/>
                <h2>Enterprise ERP & Business-Data Chatbot</h2>
                <p>Contributed to an ERP-style application covering order management, inventory, product catalogs, dispatch/delivery, and payments with Tally integration. Implemented a natural-language chatbot that retrieves live application data.</p>
            </div>
            <div className="project">
                <img src={mock07} className="zoom" alt="AWS CloudTrail Monitoring" width="100%"/>
                <h2>AWS CloudTrail Log Monitoring & Alert System</h2>
                <p>Configured AWS CloudTrail event logs into Amazon S3 with scoped IAM user policies. Built an automated Python workflow parsing S3 logs with regex to classify ERROR, WARNING, and CRITICAL security events into CSV reports.</p>
            </div>
            <div className="project">
                <img src={mock06} className="zoom" alt="Machine Learning Pipelines" width="100%"/>
                <h2>Machine Learning Models Implementation</h2>
                <p>Built end-to-end ML pipelines covering data preprocessing, feature engineering, and evaluation comparing Linear Regression, KNN, and Naive Bayes, visualized with Matplotlib metrics.</p>
            </div>
            <div className="project">
                <img src={mock05} className="zoom" alt="Modular Python API Chatbot" width="100%"/>
                <h2>Modular Python Chatbot & API Integration</h2>
                <p>Designed and developed a modular Python chatbot with external REST API integrations; supported backend testing, debugging, user-input validation workflows, and Git-based version control.</p>
            </div>
        </div>
    </div>
    );
}

export default Project;
