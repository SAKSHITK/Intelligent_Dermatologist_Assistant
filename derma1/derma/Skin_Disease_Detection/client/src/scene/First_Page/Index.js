// import React from 'react';
// import aiBot from '../allImages/bot.png';
// import bot from '../allImages/botcopy.png'
// import { useNavigate } from 'react-router-dom';
// import './Index.css';


// export default function Index() {

//     const navigate  =  useNavigate();
//   return (
//     <div className='first-container'>
//     <div className='showDesgin'></div>
//     <img src={aiBot} alt='bot-image' className='bot-image'></img>
//     <img src={bot} alt='doctor-image' className='doctor-image'></img>

//         <nav className='nav'>
//             <span>Dermi Scan</span>
//             <ul>
//                 <li>Product</li>
//                 <li>Solutions</li>
//                 <li>Login</li>
//                 <li>Signup</li>
//             </ul>
//         </nav>

//         <div className='content-container'>
//             <h1>Empowering Health with AI-Driven Skin Disease Detection</h1>

//             <p>We leverage advanced AI technology to accurately detect a variety of skin diseases, providing users with instant insights and customized recommendations. Our platform connects you with trusted dermatologists for professional consultations and suggests effective treatments and medications tailored to your skin condition. Start your journey toward healthier skin with confidence and convenience..</p>

//             <div className='first-container-button'>
//                 <button onClick={() => {navigate('/login')}} id='user-login'>User login</button>
//                 <button onClick={() => {navigate('/doctor-login')}} id='doctor-login'>Doctor Login</button>
//             </div>

//         </div>

//     </div>
//   )
// }








// import React from 'react';
// import aiBot from '../allImages/bot.png'; // Keeping your bot image
// import { useNavigate } from 'react-router-dom';
// import './Index.css';

// export default function Index() {
//   const navigate = useNavigate();

//   return (
//     <div className='landing-container'>
//       <header className='landing-header'>
//         <nav className='landing-nav'>
//           <span className='landing-logo'>DermiScan</span>
//           <ul>
//             {/* These now navigate to your new pages */}
//             <li onClick={() => navigate('/about')}>About</li>
//             <li onClick={() => navigate('/contact')}>Contact</li>
//           </ul>
//           <div className='landing-nav-actions'>
//             <button onClick={() => navigate('/login')} className='btn-login'>Login</button>
//             <button onClick={() => navigate('/register')} className='btn-signup'>Sign Up</button>
//           </div>
//         </nav>
//       </header>

//       <main className='landing-main'>
//         <div className='hero-content'>
//           <h1 className='hero-title'>
//             Instant Skin Health Insights, Powered by AI
//           </h1>
//           <p className='hero-subtitle'>
//             Take the first step towards understanding your skin. Upload an image for a preliminary analysis and connect with professional dermatologists—all from the comfort of your home.
//           </p>
//           <div className='hero-buttons'>
//             <button onClick={() => navigate('/login')} className='btn-primary'>Get Started as a User</button>
//             <button onClick={() => navigate('/doctor-login')} className='btn-secondary'>Are you a Doctor?</button>
//           </div>
//         </div>
//         <div className='hero-image-container'>
//           <img src={aiBot} alt='AI Bot illustration' className='hero-image' />
//         </div>
//       </main>
//     </div>
//   );
// }









import React from 'react';
import aiBot from '../allImages/bot.png'; // Keeping your bot image
import { useNavigate } from 'react-router-dom';
import './Index.css';

export default function Index() {
  const navigate = useNavigate();

  return (
    <div className='landing-container'>
      <div className="background-shapes">
        <div className="shape shape1"></div>
        <div className="shape shape2"></div>
        <div className="shape shape3"></div>
      </div>
      
      <header className='landing-header'>
        <nav className='landing-nav'>
          <span className='landing-logo'>DermiScan</span>
          <div className='landing-nav-actions'>
            <button onClick={() => navigate('/about')} className='btn-nav'>About Us</button>
            <button onClick={() => navigate('/contact')} className='btn-nav'>Contact</button>
          </div>
        </nav>
      </header>

      <main className='landing-main'>
        <div className='hero-content'>
          <h1 className='hero-title'>
            Instant Skin Health Insights, Powered by AI
          </h1>
          <p className='hero-subtitle'>
            Take the first step towards understanding your skin. Upload an image for a preliminary analysis and connect with professional dermatologists—all from the comfort of your home.
          </p>
          <div className='hero-buttons'>
            <button onClick={() => navigate('/login')} className='btn-primary'>Get Started as a User</button>
            <button onClick={() => navigate('/doctor-login')} className='btn-secondary'>I am a Doctor</button>
          </div>
        </div>
        <div className='hero-image-container'>
          <img src={aiBot} alt='AI Bot illustration' className='hero-image' />
        </div>
      </main>

      <section className="features-section">
        <h2 className="section-title">Why Choose DermiScan?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>AI-Powered Analysis</h3>
            <p>Get instant, data-driven insights using our advanced machine learning model.</p>
          </div>
          <div className="feature-card">
            <h3>Expert Connections</h3>
            <p>Connect seamlessly with certified dermatologists for professional advice.</p>
          </div>
          <div className="feature-card">
            <h3>Confidential & Secure</h3>
            <p>Your privacy is our priority. All data is encrypted and handled with utmost care.</p>
          </div>
        </div>
      </section>

      <section className="how-it-works-section">
        <h2 className="section-title">Simple Steps to Healthier Skin</h2>
        <div className="steps-container">
            <div className="step">
              <span>1</span>
              <h4>Upload</h4>
              <p>Securely upload a clear image of the skin area.</p>
            </div>
            <div className="step-arrow">&rarr;</div>
            <div className="step">
              <span>2</span>
              <h4>Analyze</h4>
              <p>Our AI provides an instant preliminary analysis.</p>
            </div>
            <div className="step-arrow">&rarr;</div>
            <div className="step">
              <span>3</span>
              <h4>Connect</h4>
              <p>Book an appointment with a recommended specialist.</p>
            </div>
        </div>
      </section>

    </div>
  );
}

