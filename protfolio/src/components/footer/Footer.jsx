import React from 'react'
import './Footer.css'
import user_icon from '../../assets/user_icon.svg'
const Footer = () => {
  return (
      <div id='footer' className='footer'>
        <div className="footer-top">
            <div className="footer-top-left">
                <h1>Bathmanaban</h1>
                <p>I'm Full Stack Devloper</p>
            </div>
            <div className="footer-top-right">
                <div className="footer-input">
                    <img src={user_icon} alt="" />
                    <input type="email"placeholder='Enter your Email ' />
                </div>
                <div className='footer-subscribe'>Subscribe</div>
            </div>
          </div>
          <hr />
          <div className="footer-bottom">
            <p className="footer-bottom-left">* 2025 Bathmanaban. All rights</p>
              <div className="footer-bottom-right">
                  <p>Term of Service</p>
                  <p>Privacy Policy</p>
                  <p>Connect with me</p>

            </div>
          </div>
    </div>
  )
}

export default Footer