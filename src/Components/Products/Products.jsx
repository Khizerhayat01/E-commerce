import React, { useEffect, useRef, useState } from 'react'

import './Product.scss'
import { data, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../../redux/Counterslice'
import { addListener } from '@reduxjs/toolkit'

import { FaCartArrowDown } from 'react-icons/fa'
import { addToCart } from '../../redux/CartSlice'
import {motion, useAnimate, useAnimation, useInView} from 'framer-motion'

function Products() {

   
const cardRef = useRef(null)
  //  const inVeiw = useInView({
  //   triggerOnce: true,
  // })
 const isInview = useInView(cardRef, {once: true})

  const mainControl = useAnimation()

  useEffect(() => {

     if(isInview)  {
        setTimeout(() => {
           mainControl.start('visible')
    }, 1000);
      console.log("isView state:", isInview)
    }
  
   
  },[isInview])

   console.log("isView state:", isInview)

  const navigate = useNavigate()

  const handleNavigate = () => {
    navigate('/products')

  }

 

const dispatch = useDispatch()

  const {items, status} = useSelector(state => state.products)

  console.log("Status from Products:", status);

  useEffect(() => {

    if(status === 'idl') {
      dispatch(fetchProducts())
    }
  //  const fethData =  async () => {

  // //   try {
  // //     const res = await axios.get('https://fakestoreapi.com/products')
  // //     console.log(res.data)
  // //     setProduct(res.data)
  // //   } catch (error) {
  // //     console.log(error)
  // //   }
  // //  }
  // //  fethData()
  },[status])

    if(status === 'Loading') return <p>Loading..</p>
    if(status === 'Error') return <p>Try Again</p>

  return (
    <motion.section  id="product"  ref={cardRef} 

    variants={{ 
                    hidden: {opacity:1, x:0},
                    visible: {opacity:1, x:0}
                }}
                initial='hidden'
                animate={mainControl}
                transition={{duration: 0.5, delay:0.3}}
    

    class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center gap-y-20 gap-x-10 px-4 mt-10 mb-5">


   { items.map((item, index) =>  {

return <div 

    class="w-72 bg-white shadow-md rounded-xl duration-500 hover:scale-105 hover:shadow-xl" key={index}>
        
            <img src={item.image} onClick={() => navigate(`/product/${item.id}`, { state: { item } })}
                    alt={item.title} class="h-80 w-72 object-cover rounded-t-xl object-center cursor-pointer" />
            <div class="px-4 py-3 w-72">
                <span class="text-gray-400 mr-3 uppercase text-xs">Brand</span>
                <p class="text-lg font-bold text-black truncate block capitalize">{item.title.length > 20 ? `${item.title.slice(0,20)}` : item.title}</p>
                <div class="flex items-center justify-around">
                    <p class="text-lg font-semibold text-black cursor-auto my-3">${item.price}</p>
                    {/* <del>
                        <p class="text-sm text-gray-600 cursor-auto ml-2">$199</p>
                    </del> */}
                    {/* <div class="ml-auto"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                            fill="currentColor" class="bi bi-bag-plus" viewBox="0 0 16 16">
                            <path fill-rule="evenodd"
                                d="M8 7.5a.5.5 0 0 1 .5.5v1.5H10a.5.5 0 0 1 0 1H8.5V12a.5.5 0 0 1-1 0v-1.5H6a.5.5 0 0 1 0-1h1.5V8a.5.5 0 0 1 .5-.5z" />
                            <path
                                d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-3.5zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5z" />
                        </svg></div> */}
                       
                        <button class='bi bi-bag-plus bg-sky-50 ml-20' > <FaCartArrowDown onClick={() => dispatch(addToCart(item), console.log('click'))} class="text-black text-lg capitalize cursor-pointer " /></button>
                       {/* <div  class='bi bi-bag-plus bg-sky-50 ml-20 '></div>  */}
                </div>
            </div>
      
    </div>
 
}) }


</motion.section>
    // <div  className='Product-container'>
    
       
    //     {items.map((prodt, index) => {
    //     return   <div className="Product-Info" key={index}>
    //        <div className="Product-Container">
    //         <div className="Product-image-container">
    //             <div>
    //             <img className="Product-Image" src={prodt.image} alt={prodt.title} />
    //             </div>
    //         </div>
    //         <div className='Product-info-contaienr'>
    //             <div>
    //               <h4 className='Product-Heading'>{prodt.title.length > 20 ? `${prodt.title.slice(0,20)}...`: prodt.title}</h4>
      
    //     <p className='Product-Details'>{prodt.price}</p>
    //       <button className='Product-Cart font-bold' onClick={() => dispatch(addToCart(prodt))}>Add to Cart</button>
    //              </div>
    //         </div>

    //      </div>
    //     </div>
     
    //     }) }
       
    // </div>
  )
}

export default Products