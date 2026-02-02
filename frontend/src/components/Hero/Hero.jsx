import React from 'react'
import './Hero.css'
import image from '../../assets/hero.jpeg';
import {Link} from 'react-router-dom'
const Hero = () => {
  return (
    // hero section of the landing page
    <div>
      <div className="hero">
        <div className="hero-left">
            <h1 className="heading">AI-Powered Applicant Tracking System</h1>
            <p className="sub-heading">Automatically screen resumes, score candidates, and hire faster.</p>
            <Link to='/signup' className='btn'>Get Started</Link>
        </div>
        <div className="hero-right">
            <img src={image} alt="Project Logo" className='hero-right-image'/>
        </div>
      </div>
    </div>
  )
}

export default Hero
