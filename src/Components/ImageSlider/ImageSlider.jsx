import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import ArrowRightIcon from '@mui/icons-material/ArrowRight';
import { FaArrowsLeftRight, FaChevronLeft, FaChevronRight } from 'react-icons/fa6';
import { red } from '@mui/material/colors';



 const images = [
        'https://images.pexels.com/photos/7679865/pexels-photo-7679865.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/6207744/pexels-photo-6207744.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://www.pymnts.com/wp-content/uploads/2016/07/tsys-permission-marketing.jpg',
    ]


const ImageSlider = () => {

    const [[page, direction], setPage] = useState([0,0])

   
    const paginate = (newDirection) => {
      setPage(([prevPage, _]) => {
    const newPage = (prevPage + 1 + images.length) % images.length;
    return [newPage, 1];
  });
    //     const newPage = (page + newDirection + images.length) % images.length;
    // setPage([newPage, newDirection]);
    }

    useEffect(() => {
     const timer =  setInterval(() => {
           paginate(1)
       
      },3000)
      return () => {
        clearInterval(timer)
      }
  
    },[])
    
  return (
    <>
{/* 
   <div class='absolute z-20 h-[80vh] w-full overflow-hidden flex items-center text-center flex-col justify-center'>
     <h2 className="heading"> <span style={{color: '#E2725A',fontWeight: 'bold'}}>Premium</span> Products & <br/>
         Beauty Assets</h2>
        <button class='cta btn-primary my-5 transition-transform duration-300 ease-in-out transform hover:scale-105'>Explore more</button>


   </div>

      <div class="relative h-[80vh] w-full overflow-hidden">

    <div className="absolute inset-0 z-10 h-full w-full bg-black/50" />

          
        <AnimatePresence initial={false} custom={direction} class='bg-black/100'>
          <motion.img 
        src={[images[page]]}
        initial={{opacity:0}}
        animate={{opacity:1}}
        exit={{opacity:0}}
        
         transition={{duration: 0.7, delay:0.6}}
        alt={`slide ${page}`} 
        srcset=""
        class='object-cover bg-black bg-cover h-[80vh] item-center w-full '
        />
        </AnimatePresence>

      
    </div>
      {/* <button onClick={() => paginate(1)} style={{color: 'black', zIndex:9999}}>
           <FaChevronLeft class='font-medium'/>
        </button>

        <button onClick={() => paginate(-1)}>
          <FaChevronRight class='font-medium'/>d
        </button> */} 
        <div className="relative h-[80vh] w-full overflow-hidden ">
  {/* Overlay Text */}
  <div className="absolute z-20 h-[80vh] w-full flex items-center justify-center flex-col text-center px-4">
    <h2 className="heading">
      <span style={{ color: '#E2725A', fontWeight: 'bold' }}>Premium</span> Products & <br />
      Beauty Assets
    </h2>
    <button className="cta btn-primary my-5 transition-transform duration-300 ease-in-out transform hover:scale-105">
      Explore more
    </button>
  </div>

  {/* Overlay Filter */}
  <div className="absolute inset-0 z-10 h-full w-full bg-black/50" />

  {/* Slider Image */}
  <AnimatePresence initial={false} custom={direction}>
    <motion.img
      src={images[page]}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, delay: 0.6 }}
      alt={`slide ${page}`}
      className="object-cover w-full h-[80vh]"
    />
  </AnimatePresence>
</div>

    </>
  
  )
}

export default ImageSlider