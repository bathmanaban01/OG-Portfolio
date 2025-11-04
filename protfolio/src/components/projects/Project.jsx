import React from 'react'
import './project.css'
import theme_patttern from '../../assets/theme_pattern.svg'
import mywork_data from '../../assets/mywork_data.js'
import arrow_icon from '../../assets/arrow_icon.svg'

export const Project = () => {
  return (
      <div id='Project'>
      <div className="my-work">
        <div className="work-titel">
          <h1>My Projects </h1>
          <img src={theme_patttern } alt=''/>
        </div>
        <div className="mywork-continer">
          {mywork_data.map((work, index) => {
            return <img key={index} src={work.w_img} alt=""/>
          })}
        </div>
        <div className="work-showmore">
          <p>Show More</p>
          <img src={arrow_icon} alt=''/>
        </div>
          </div>
    </div>
  )
}
export default Project