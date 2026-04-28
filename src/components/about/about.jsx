import React from 'react'
import './about.css'
import about_img from '../../assets/about.png'

const About = ({ setPlayState }) => {
  return (
    <div className='about'>
      <div className="about-left">
      <img src={about_img} alt=""  className='about-img'/>
      <div className='play-icon-wrapper' onClick={() => { console.log('Play icon clicked'); setPlayState(true); }}>
        <div className='play-icon'></div>
      </div>
      </div>
      <div className="about-right">
        <h3>ABOUT UNIVERSITY</h3>
        <h2>Nurturing Tomorrow's Leaders Today</h2>
        <p>Embark on a transformative educational journey with our university's comprehensive education programs.Our cutting-edge curriculum is designed to empower students with the knowledge ,skills ,and experiences needed to excel in the dynamic field of education</p>
        <p>With a focus on innovation ,hands-on learning, and personalized mentorship, our programs prepare aspiring educators to make a meaningful impact in classrooms, schools,and communities. </p>
        <p>Join us in shaping the future of education and become a catalyst for positive change in the lives of students worldwide.</p>
      </div>
    </div>
  )
}

export default About

