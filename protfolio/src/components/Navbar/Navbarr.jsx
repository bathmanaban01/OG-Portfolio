import React, { useState } from 'react'
import './Navebarr.css'
import AnchorLink from "react-anchor-link-smooth-scroll";





const Navbarr = () => {

  const[setMenu] = useState("home")
  return (
    <div id='Navbar' className='Navbar'>
      <div className='logo'>
        <h1 >Bathu.com</h1>
        </div>
          <ul  className='Nav-manu'>
        <li ><AnchorLink className='anchor-link' href='#home'><p onClick={()=>setMenu('home')}>Home</p></AnchorLink>  </li>
        <li><AnchorLink className='anchor-link' offset={50} href='#about'><p  onClick={()=>setMenu('about')}>About</p></AnchorLink>  <></> </li>
        <li><AnchorLink className='anchor-link' offset={50} href='#Project'><p  onClick={()=>setMenu('Project')}>Project</p></AnchorLink><></> </li>
        <li><a className="anchor-link" href="https://www.linkedin.com/in/bathmanaban01-sekar" target="_blank"  rel="noopener noreferrer"> LinkedIn</a></li>
        <li> <a className="anchor-link" href="https://github.com/bathmanaban01" target="_blank" rel="noopener noreferrer"> GitHub </a></li>
      </ul>
          <div className="nav-conect"><AnchorLink className='anchor-link' offset={50} href='#contect'>connect With Me </AnchorLink></div>
    </div>
  )
}

export default Navbarr