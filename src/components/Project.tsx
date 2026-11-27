import React from "react";
import gtmImage from '../assets/images/gtm-execution.jpg';
import telecallingImage from '../assets/images/telecalling-agent.jpg';
import cloudtrailImage from '../assets/images/cloudtrail-cloudwatch.jpg';
import chatbotImage from '../assets/images/modular-chatbot.jpg';
import mock08 from '../assets/images/mock08.png';
import mock06 from '../assets/images/mock06.png';
import '../assets/styles/Project.scss';

function Project() {
    return(
    <div className="projects-container" id="projects">
        <h1>Featured Projects</h1>
        <div className="projects-grid">
            <div className="project">
                <a href="https://www.tapistro.com/blog/gtm-execution-build-ship-act" target="_blank" rel="noreferrer">
                    <img src={gtmImage} className="zoom" alt="GTM Execution: Build, Ship & Act" width="100%"/>
                </a>
                <a href="https://www.tapistro.com/blog/gtm-execution-build-ship-act" target="_blank" rel="noreferrer">
                    <h2>GTM Execution: Build, Ship & Act</h2>
                </a>
                <p>Architected an AI-powered Go-To-Market execution platform integrating Apollo.io, SalesRobot, Saleshandy, and Twilio across Email, LinkedIn, SMS, and WhatsApp. Unites account data enrichment (Build), real-time buyer signals (Ship), and autonomous AI-assisted multi-channel outreach with living in-app CRM records (Act).</p>
            </div>
            <div className="project">
                <a href="https://www.commure.com/blog/how-ai-agents-are-transforming-the-healthcare-call-center" target="_blank" rel="noreferrer">
                    <img src={telecallingImage} className="zoom" alt="RAG-Based AI Telecalling Agent" width="100%"/>
                </a>
                <a href="https://www.commure.com/blog/how-ai-agents-are-transforming-the-healthcare-call-center" target="_blank" rel="noreferrer">
                    <h2>RAG-Based AI Telecalling Agent</h2>
                </a>
                <p>Engineered an intelligent real-time voice telecalling agent leveraging Twilio Voice APIs and low-latency bi-directional WebSockets. Integrates Retrieval-Augmented Generation (RAG) to dynamically fetch verified knowledge base documentation, grounding live conversational responses with secure context retrieval during live calls.</p>
            </div>
            <div className="project">
                <a href="https://aws.amazon.com/blogs/mt/analyzing-cloudtrail-in-cloudwatch/" target="_blank" rel="noreferrer">
                    <img src={cloudtrailImage} className="zoom" alt="AWS CloudTrail Log Analysis in CloudWatch" width="100%"/>
                </a>
                <a href="https://aws.amazon.com/blogs/mt/analyzing-cloudtrail-in-cloudwatch/" target="_blank" rel="noreferrer">
                    <h2>AWS CloudTrail Log Analysis in CloudWatch</h2>
                </a>
                <p>Configured continuous streaming of AWS CloudTrail audit logs directly into Amazon CloudWatch Logs. Built custom metric filters, CloudWatch alarms, and interactive real-time dashboard visualizations to analyze top API calls, unauthorized access attempts, and critical IAM activity without external scripts.</p>
            </div>
            <div className="project">
                <img src={mock08} className="zoom" alt="Enterprise ERP & Chatbot" width="100%"/>
                <h2>Enterprise ERP & Business-Data Chatbot</h2>
                <p>Contributed to an ERP-style application covering order management, inventory, product catalogs, dispatch/delivery, and payments with Tally integration. Implemented a natural-language chatbot that retrieves live application data.</p>
            </div>
            <div className="project">
                <img src={mock06} className="zoom" alt="Machine Learning Pipelines" width="100%"/>
                <h2>Machine Learning Models Implementation</h2>
                <p>Built end-to-end ML pipelines covering data preprocessing, feature engineering, and evaluation comparing Linear Regression, KNN, and Naive Bayes, visualized with Matplotlib metrics.</p>
            </div>
            <div className="project">
                <a href="https://www.revechat.com/blog/chatbot-best-practices/" target="_blank" rel="noreferrer">
                    <img src={chatbotImage} className="zoom" alt="Modular Python Chatbot & API Integration" width="100%"/>
                </a>
                <a href="https://www.revechat.com/blog/chatbot-best-practices/" target="_blank" rel="noreferrer">
                    <h2>Modular Python Chatbot & API Integration</h2>
                </a>
                <p>Designed and developed an extensible modular Python chatbot following conversational AI best practices. Implemented external REST API integrations, structured multi-turn dialogue management, robust input validation, and automated response routing.</p>
            </div>
        </div>
    </div>
    );
}

export default Project;
