// import React from 'react';

// import './index.css';

// export default function index() {
//   return (
//     <div className='footer-container'>
//         <h1>Come back again...</h1>
//     </div>
//   )
// }



import React from 'react';
import { useNavigate } from 'react-router-dom';
import './index.css';

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-section about">
          <h2 className="footer-logo">DermiScan</h2>
          <p>
            AI-powered skin analysis to help you take the first step towards better skin health. Our mission is to make preliminary dermatological information accessible to everyone.
          </p>
        </div>

        <div className="footer-section links">
          <h3>Quick Links</h3>
          <ul>
            <li onClick={() => navigate('/home')}>Home</li>
            <li onClick={() => navigate('/about')}>About Us</li>
            <li onClick={() => navigate('/contact')}>Contact Us</li>
            {/* These can be made into links to new pages later */}
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div className="footer-section contact-info">
          <h3>Contact Info</h3>
          <p><strong>Email:</strong> support@dermiscan.com</p>
          <p><strong>Phone:</strong> +91 123-456-7890</p>
          <p><strong>Location:</strong> Karnataka, India</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} DermiScan | All Rights Reserved</p>
        <p className="footer-disclaimer">
          <strong>Disclaimer:</strong> This tool is for informational purposes only and is not a substitute for professional medical advice.
        </p>
      </div>
    </footer>
  );
}
