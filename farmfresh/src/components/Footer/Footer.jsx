import React from 'react';
import './Footer.css';
import { assets } from '../../assets/assets';

const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className='footer-content'>
        <div className="left-content">
          <img src={assets.logo} alt="FarmFresh Logo" />
          <p>FarmFresh delivers fresh fruits, vegetables, and healthy beverages right to your door. Taste the freshness in every bite!</p><br/>
          <div className="icons">
            <img src={assets.facebook_icon} alt="Facebook" />
            <img src={assets.linkedin_icon} alt="LinkedIn" />
            <img src={assets.twitter_icon} alt="Twitter" />
          </div>
        </div>

        
        <div className="middle-content">
          <h2>Company</h2>
          <br/>
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Our Products</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        
        <div className="right-content">
          <h2>Get In Touch</h2>
          <p>📞 +91-953-343-9678</p>
          <p>📧 support@farmfresh.in</p>
          <p>📍 Tirupati, India</p>
        </div>
      </div>


      <p className='footer-copyright'>
        © {new Date().getFullYear()} FarmFresh. All rights reserved.
      </p>
    </div>
  );
};

export default Footer;
