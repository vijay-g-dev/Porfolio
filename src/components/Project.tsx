import React from "react";
import gtmImage from '../assets/images/gtm-execution.jpg';
import telecallingImage from '../assets/images/telecalling-agent.jpg';
import cloudtrailImage from '../assets/images/cloudtrail-cloudwatch.jpg';
import erpImage from '../assets/images/erp-dashboard.png';
import mlPipelineImage from '../assets/images/ml-pipeline.png';
import chatbotImage from '../assets/images/modular-chatbot.jpg';
import '../assets/styles/Project.scss';

function Project() {
    return(
    <div className="projects-container" id="projects">
        <h1>Featured Projects</h1>
        <div className="projects-grid">
            <div className="project">
                <a href="https://www.tapistro.com/blog/gtm-execution-build-ship-act" target="_blank" rel="noreferrer" className="project-image-link">
                    <img src={gtmImage} alt="GTM Execution: Build, Ship & Act" />
                </a>
                <a href="https://www.tapistro.com/blog/gtm-execution-build-ship-act" target="_blank" rel="noreferrer">
                    <h2>GTM Execution: Build, Ship & Act</h2>
                </a>
                <p>Architected an AI-powered Go-To-Market execution platform integrating Apollo.io, SalesRobot, Saleshandy, and Twilio across Email, LinkedIn, SMS, and WhatsApp. Unites account data enrichment (Build), real-time buyer signals (Ship), and autonomous AI-assisted multi-channel outreach with living in-app CRM records (Act).</p>
            </div>

            <div className="project">
                <a href="https://www.commure.com/blog/how-ai-agents-are-transforming-the-healthcare-call-center" target="_blank" rel="noreferrer" className="project-image-link">
                    <img src={telecallingImage} alt="RAG-Based AI Telecalling Agent" />
                </a>
                <a href="https://www.commure.com/blog/how-ai-agents-are-transforming-the-healthcare-call-center" target="_blank" rel="noreferrer">
                    <h2>RAG-Based AI Telecalling Agent</h2>
                </a>
                <p>Engineered an intelligent real-time voice telecalling agent leveraging Twilio Voice APIs and low-latency bi-directional WebSockets. Integrates Retrieval-Augmented Generation (RAG) to dynamically fetch verified knowledge base documentation, grounding live conversational responses with secure context retrieval during live calls.</p>
            </div>

            <div className="project">
                <a href="https://aws.amazon.com/blogs/mt/analyzing-cloudtrail-in-cloudwatch/" target="_blank" rel="noreferrer" className="project-image-link">
                    <img src={cloudtrailImage} alt="AWS CloudTrail Log Analysis in CloudWatch" />
                </a>
                <a href="https://aws.amazon.com/blogs/mt/analyzing-cloudtrail-in-cloudwatch/" target="_blank" rel="noreferrer">
                    <h2>AWS CloudTrail Log Analysis in CloudWatch</h2>
                </a>
                <p>Configured continuous streaming of AWS CloudTrail audit logs directly into Amazon CloudWatch Logs. Built custom metric filters, CloudWatch alarms, and interactive real-time dashboard visualizations to analyze top API calls, unauthorized access attempts, and critical IAM activity without external scripts.</p>
            </div>

            <div className="project">
                <a href="https://www.digipixmedia.in/services/erp" target="_blank" rel="noreferrer" className="project-image-link">
                    <img src={erpImage} alt="Enterprise ERP & Business-Data Chatbot" />
                </a>
                <a href="https://www.digipixmedia.in/services/erp" target="_blank" rel="noreferrer">
                    <h2>Enterprise ERP Application & Business-Data Chatbot</h2>
                </a>
                <p>Engineered enterprise-grade ERP modules for order management, inventory control, product catalogs, dispatch/delivery tracking, and accounting data integration. Built an AI chatbot interface allowing users to query live operational data using natural language.</p>
            </div>

            <div className="project">
                <a href="https://scikit-learn.org/stable/auto_examples/classification/plot_classifier_comparison.html" target="_blank" rel="noreferrer" className="project-image-link">
                    <img src={mlPipelineImage} alt="Machine Learning Models Implementation" />
                </a>
                <a href="https://scikit-learn.org/stable/auto_examples/classification/plot_classifier_comparison.html" target="_blank" rel="noreferrer">
                    <h2>Machine Learning Models Implementation</h2>
                </a>
                <p>Built end-to-end ML pipelines covering data preprocessing, feature engineering, and evaluation comparing Linear Regression, KNN, and Naive Bayes, visualized with Matplotlib decision boundary metrics and validation plots.</p>
            </div>

            <div className="project">
                <a href="https://www.revechat.com/blog/chatbot-best-practices/" target="_blank" rel="noreferrer" className="project-image-link">
                    <img src={chatbotImage} alt="Modular Python Chatbot & API Integration" />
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
