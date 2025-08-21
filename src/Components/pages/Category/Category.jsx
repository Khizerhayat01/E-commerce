import React, { useEffect, useRef } from 'react'
import './Category.scss'
import { animate, motion, useAnimation, useInView } from 'framer-motion'

function Category() {

    const ref = useRef(null)
    const isInview = useInView(ref, {once: true})

    const mainControl = useAnimation()

    useEffect(() => {
        if(isInview) {
            mainControl.start('visible')
            console.log('categories', isInview)
        }
    },[isInview])
    
  return (
   <div class="bg-white  h-screen h-full py-8 sm:py-8 lg:py-12 mt-[80px]" style={{backgroundColor: '#36454F'}}>
    <div class="mx-auto max-w-screen-2xl px-18 md:px-20 w-fix">
        <div ref={ref} class="mb-4 flex items-center justify-between gap-8 sm:mb-8 md:mb-12">
            <motion.div 
            variants={{ 
                hidden: {opacity:0, x: 85},
                visible: {opacity:1, x:0}
            }}
            initial='hidden'
            animate={mainControl}
            transition={{duration: 0.5, delay:0.3}}

            class="flex items-center gap-12">
                <h2 class="text-2xl font-bold text-gray-800 lg:text-3xl dark:text-white">Gallery</h2>

                <p class="hidden max-w-screen-sm text-gray-500 dark:text-gray-300 md:block">
                    Elevate your style with our premium, trend-forward clothing made for every vibe. <br />
                    Where comfort meets confidence — wear it your way.
                </p>
            </motion.div>
                
            <a href="#"
                class="inline-block rounded-lg border bg-white dark:bg-gray-700 dark:border-none px-4 py-2 text-center text-sm font-semibold text-gray-500 dark:text-gray-200 outline-none ring-indigo-300 transition duration-100 hover:bg-gray-100 focus-visible:ring active:bg-gray-200 md:px-8 md:py-3 md:text-base">
                More
            </a>
        </div>

        <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 xl:gap-8">
          
            <motion.a ref={ref}
                 variants={{ 
                hidden: {opacity:0, x: -95},
                visible: {opacity:1, x:0}
            }}
            initial='hidden'
            animate='visible'
            transition={{duration: 0.5, delay:0.3}}
            
            href="#"
                class="group relative flex h-48 items-end overflow-hidden rounded-lg bg-gray-100 shadow-lg md:h-80">
                <img src="https://plus.unsplash.com/premium_photo-1676890199183-7594728c3800?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" loading="lazy" alt="Photo by Minh Pham" class="absolute inset-0 h-full w-full object-cover object-center transition duration-200 group-hover:scale-110" />

                <div
                    class="pointer-events-none absolute inset-0 bg-gradient-to-t from-gray-800 via-transparent to-transparent opacity-50">
                </div>

                <span class="relative ml-4 mb-3 inline-block text-sm text-white md:ml-5 md:text-lg">VR</span>
            </motion.a>
           
            <motion.a ref={ref}
             variants={{ 
                hidden: {opacity:0, x: -95},
                visible: {opacity:1, x:0}
            }}
            initial='hidden'
            animate={mainControl}
            transition={{duration: 0.7, delay:0.4}}
            href="#"
                class="group relative flex h-48 items-end overflow-hidden rounded-lg bg-gray-100 shadow-lg md:col-span-2 md:h-80">
                <img src="https://images.unsplash.com/photo-1558171813-4c088753af8f?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" loading="lazy" alt="Photo by Magicle" class="absolute inset-0 h-full w-full object-cover object-center transition duration-200 group-hover:scale-110" />

                <div
                    class="pointer-events-none absolute inset-0 bg-gradient-to-t from-gray-800 via-transparent to-transparent opacity-50">
                </div>

                <span class="relative ml-4 mb-3 inline-block text-sm text-white md:ml-5 md:text-lg">Tech</span>
            </motion.a>
       
            <motion.a 
             variants={{ 
                hidden: {opacity:0, x: 95},
                visible: {opacity:1, x:0}
            }}
            initial='hidden'
            animate={mainControl}
            transition={{duration: 0.6, delay:0.5}}
            href="#"
                class="group relative flex h-48 items-end overflow-hidden rounded-lg bg-gray-100 shadow-lg md:col-span-2 md:h-80">
                <img src="https://images.unsplash.com/photo-1561527090-a1a24ce97af4?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" loading="lazy" alt="Photo by Martin Sanchez" class="absolute inset-0 h-full w-full object-cover object-center transition duration-200 group-hover:scale-110" />

                <div
                    class="pointer-events-none absolute inset-0 bg-gradient-to-t from-gray-800 via-transparent to-transparent opacity-50">
                </div>

                <span class="relative ml-4 mb-3 inline-block text-sm text-white md:ml-5 md:text-lg">Dev</span>
            </motion.a>
           
            <motion.a 
             variants={{ 
                hidden: {opacity:0, x: 85},
                visible: {opacity:1, x:0}
            }}
            initial='hidden'
            animate={mainControl}
            transition={{duration: 0.6, delay:0.4}}

            href="#"
                class="group relative flex h-48 items-end overflow-hidden rounded-lg bg-gray-100 shadow-lg md:h-80">
                <img src="https://images.unsplash.com/photo-1709417596263-a7a965e73314?q=80&w=2127&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" loading="lazy" alt="Photo by Lorenzo Herrera" class="absolute inset-0 h-full w-full object-cover object-center transition duration-200 group-hover:scale-110" />

                <div
                    class="pointer-events-none absolute inset-0 bg-gradient-to-t from-gray-800 via-transparent to-transparent opacity-50">
                </div>

                <span class="relative ml-4 mb-3 inline-block text-sm text-white md:ml-5 md:text-lg">Retro</span>
            </motion.a>
          
        </div>
    </div>
</div>
  )
}

export default Category