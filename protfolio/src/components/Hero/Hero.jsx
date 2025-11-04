import React from 'react'
import './Hero.css'
import profile_img from '../../assets/profile_img.svg';
import AnchorLink from "react-anchor-link-smooth-scroll";




const Hero = () => {
  return (
    <div  id="home" className='Hero'>
      <img  src={profile_img} alt='hero'/>
          <h1><span>I'm Bathmanaban Sekar,</span> fullstark devloper</h1>
          <p>I'm Full stack devloper from india</p>
          <div className="hero-action">
              <div className="hero-connect"><AnchorLink className='anchor-link' offset={50} href='#contect'>connect with me</AnchorLink></div>
              <div className="hero-resume">my resume</div>
          </div>

    </div>
  )
}

export default Hero