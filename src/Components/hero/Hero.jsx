import React from 'react'
import './Hero.scss'
import {motion} from 'framer-motion'

const Hero = () =>  {
  return (
    <div className='Hero'>
      
        <div className="Hero-inside">
        <motion.div variants={
          {hidden: {opacity:0, y: 75},
            visible: {opacity:1, y:0}
        }}
        initial= 'hidden'
        animate= 'visible'
      

        
        className="Hero-Content">
        <h2 className="heading"> <span className='Hero-Health'>Health</span> Foods & <br/>
        Natural Beauty Products</h2>
        <p className="sub-heading">Where Wellness Meets Nature</p>
        <button className='cta btn-primary'>Explore more</button>
        </motion.div>
        <div className="Hero-Image">
        </div>
       
      
        </div>
    </div>
  )
}

export default Hero