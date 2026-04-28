import React, { useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import { Hero } from './components/Hero/Hero'
import { Programs } from './components/Programs/programs'
import Title from './components/Title/Title'
import About from './components/about/about'
import Campus from './components/campus/campus'
import Testimonials from './components/testimonials/testimonials'
import Contact from './components/contact/contact'
import Footer from './components/Footer/footer'
import VideoPlayer from './components/videoplayer/videoplayer'

const App = () => {
  const [playState, setPlayState] = useState(false);

  return (
    <div>
      <Navbar />
      <div id="hero"><Hero /></div>
      <div className="container">
        <Title  subtitle="Our PROGRAM" Title='What We Offer'/>
        <div id="program"><Programs /></div>
        <div id="about"><About setPlayState={setPlayState} /></div>
        <Title subtitle='Gallery' Title='Campus photos'/>
        <div id="campus"><Campus /></div>
        <Title subtitle='Testimonials' Title='What Our Students Say'/>
        <div id="testimonials"><Testimonials /></div>
        <Title subtitle='Contact Us' Title='Get In Touch'/>
        <div id="contact"><Contact /></div>
        <Footer />
      </div>
      <VideoPlayer playState={playState} setPlayState={setPlayState} />
      <div className="container">
        <Title subtitle='Campus Tour' Title='Watch Our Story'/>
        <div className="videomp4">
          <video width="100%" controls>
            <source src="/school%20video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </div>
  )
}

export default App
