import React, { useEffect } from 'react'
import './Home.scss'
import Hero from '../../hero/Hero'
import Category from '../Category/Category'
import Products from '../../Products/Products'
import ImageSlider from '../../ImageSlider/ImageSlider'
import { useLocation } from 'react-router-dom'


function Home() {

  const location = useLocation()
  // console.log('location', location)

   useEffect(() => {
     const hash = location.hash;
     console.log('hash', hash)
    if (hash) {
      // Delay to make sure the section is rendered
      setTimeout(() => {
        const element = document.querySelector(hash);
        console.log('element', element)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100); // small delay to allow render
    }
  //    if (location.hash) {
  //     const id = location.hash.replace('#', '');
  //     const element = document.getElementById(id);
  //     if (element) {
  //       element.scrollIntoView({ behavior: 'smooth' });
  //     }
  //   }
  //   // Scroll to the top of the page when the component mounts
  //   window.scrollTo(0, 0);
  //   // Optionally, you can also log the current path
  //   console.log('Current path:', location.pathname);
  },[location])

  return (
    <div className='Home'>
      
    
      <section className='Collection-Container'>
          <ImageSlider/>
      <div className="content">
        <Category/>
   
      </div>
      </section>

      <section id='product' className='Collection-Container'>
    
      <div className="content">
        <Products/>
      </div>
      </section>
    </div>
  )
}

export default Home