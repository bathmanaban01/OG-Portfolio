import React from 'react'
import "./About.css"
import them_pattern from '../../assets/theme_pattern.svg'
import profile_img from '../../assets/about_profile.svg'

const About = () => {
return (
    <div id='about' className='about'>
        <div className="about-titel">
            <h1>About Me</h1>
            <img src={them_pattern} alt='' />
        </div>
        <div className="about-section">
            <div className="about-left">
                <img src={profile_img} alt=''/>
            </div>
            <div className="about_right">
                <div className="about-parra">
                    <p>Enthusiastic and dedicated Full Stack Developer with hands-on experience in Python, Django, React, and front-end technologies. Passionate about building dynamic, user-friendly web applications and continually learning new technologies.</p>
                    <p>Strong problem-solving skills and a collaborative mindset, with a foundation in physics and specialized training in full-stack development. I believe in writing code that not only works but is also maintainable, scalable, and user-friendly.</p>
                </div>
                <div className="about-skills">
                    <div className="about-skill"><p>HTML & CSS</p> <hr style={{ width: '50%' }} /></div>
                    <div className="about-skill"><p>JAVASCRIPT</p> <hr style={{ width: '70%' }} /></div>
                    <div className="about-skill"><p>REACT</p> <hr style={{ width: '60%' }} /></div>
                    <div className="about-skill"><p>PYTHON</p> <hr style={{ width: '70%' }} /></div>
                    <div className="about-skill"><p>DJANGO</p> <hr style={{ width: '60%' }} /></div>
                    <div className="about-skill"><p>Version Control & Collaboration</p> <hr style={{ width:'50%'}}/></div>
                    
                </div>
            </div>
            </div>
                {/*}<div className='about-achievements'> 
                <div className='about-achievement'>
                    <h1>10+</h1>
                    <p>YEAR OF EXPERIENCE</p>
                </div>
                <hr />
                <div className='about-achievement'>
                    <h1>90+</h1>
                    <p>PROJECTS COMPLETED</p>
                </div>
                <hr/>
                <div className='about-achievement'>
                    <h1>15+</h1>
                    <p>HAPPY CUSTOMERS </p>
            </div>

        </div>{*/}
    </div>
)
}

export default About