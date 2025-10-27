import React from 'react';
import NavigationBar from '../Navigation_bar/Nav';
import Footer from '../Footer';
import './About.css';

// Placeholder images - replace with actual images if you have them
const teamMember1 = 'https://placehold.co/150x150/667eea/ffffff?text=Team+Member';
const teamMember2 = 'https://placehold.co/150x150/764ba2/ffffff?text=Team+Member';
const teamMember3 = 'https://placehold.co/150x150/667eea/ffffff?text=Team+Member';

const About = () => {
  return (
    <>
      {/* <NavigationBar /> */}
      <div className="about-page">
        <div className="about-hero">
          <div className="about-hero-content">
            <h1>Pioneering a Healthier Future with AI</h1>
            <p>Your trusted partner in accessible dermatological care.</p>
          </div>
        </div>

        <div className="about-section-wrapper">
          <div className="about-section">
            <h2>Our Mission</h2>
            <p>
              At DermiScan, our mission is to empower individuals by providing instant, AI-driven insights into their skin health. We believe that early detection and access to information are key to better health outcomes. By leveraging cutting-edge machine learning technology, we aim to bridge the gap between concern and consultation, making preliminary skin analysis accessible to everyone, anywhere.
            </p>
          </div>

          <div className="about-section vision-section">
            <h2>Our Vision</h2>
            <p>
              We envision a world where technology and healthcare work hand-in-hand to create a more proactive and preventative approach to personal well-being. Our goal is to be at the forefront of this change, continuously innovating to provide tools that are not only intelligent and accurate but also user-friendly and reassuring.
            </p>
          </div>
        </div>

        <div className="how-it-works-section">
          <h2>How It Works</h2>
          <div className="steps-container">
            <div className="step">
              <div className="step-icon">1</div>
              <h3>Upload Image</h3>
              <p>Simply take a clear photo of the skin area and upload it securely through our application.</p>
            </div>
            <div className="step">
              <div className="step-icon">2</div>
              <h3>AI Analysis</h3>
              <p>Our advanced model analyzes the image against a vast database to identify potential issues.</p>
            </div>
            <div className="step">
              <div className="step-icon">3</div>
              <h3>Get Insights</h3>
              <p>Receive a preliminary analysis, accuracy level, and a suggested course of action instantly.</p>
            </div>
             <div className="step">
              <div className="step-icon">4</div>
              <h3>Connect</h3>
              <p>We help you find qualified dermatologists and book an appointment directly through the app.</p>
            </div>
          </div>
        </div>

        <div className="team-section">
            <h2>Meet the Team</h2>
            <p className="team-intro">The innovative minds behind DermiScan, dedicated to revolutionizing healthcare.</p>
            <div className="team-members">
                <div className="team-member">
                    <img src={teamMember1} alt="Team Member 1" />
                    <h4>Shreyas K S</h4>
                    <p>Lead Developer & AI Specialist</p>
                </div>
                <div className="team-member">
                    <img src={teamMember2} alt="Team Member 2" />
                    <h4>Yashwanth Y K</h4>
                    <p>UX/UI Designer</p>
                </div>
                <div className="team-member">
                    <img src={teamMember3} alt="Team Member 3" />
                    <h4>Sakshi T K</h4>
                    <p>Healthcare Consultant</p>
                </div>
            </div>
        </div>
        
        <div className="about-section disclaimer">
            <h2>Important Disclaimer</h2>
            <p>
                DermiScan is an informational tool designed for preliminary analysis and is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or another qualified health provider with any questions you may have regarding a medical condition.
            </p>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default About;

