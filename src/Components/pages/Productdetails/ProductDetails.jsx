// import React from 'react'
// import './ProductDetails.scss'
// import { useDispatch, useSelector } from 'react-redux'
// import { increment } from '../../../redux/Counterslice'
// import { addToCart } from '../../../redux/CartSlice'
// import Products from '../../Products/Products'

// const ProductDetails = () => {

//   // const count = useSelector((state) => state.count)
//   const disptch = useDispatch()

//   return (
//     // <div className='Product'>

//     //   <div className="Product-Container">

//     //   <div className="Product-Img">

//     //   </div>


//     //   <div className="Product-content">

//     //     <div className="Product-Heading">
//     //       <h2 className="Heading">Organic Chia Seeds - 500g</h2>
//     //     </div>

//     //     <div className="Product-Price">
//     //       <div className="Price">$9.99</div>
//     //     </div>

        

//     //     <div className="Product-Paragraph">
//     //       <div className="pragraph">
//     //         These nutrient-rich organic chia seeds are perfect for adding to <br />
//     //          smoothies, yogurt, oatmeal, and baked goods. Packed with <br />
//     //           fiber, omega-3 fatty acids, and protein to support <br />
//     //           your healthy lifestyle.
//     //       </div>
//     //     </div>

//     //     <div className="Product-Quantity">
//     //     {/* <label for="quantity">Quantity:</label>
//     //            <input
//     //            type="number"
//     //            id="quantity"
//     //             name="quantity"
//     //             min="1"
//     //             max="10"
//     //             value="1"
//     //           /> */}
//     //     </div>
//     //     <div>
//     //       <input type="number" />
//     //       <button>update</button>
//     //       <button>remove</button>
//     //     </div>
         
//     //     <button className='Product-Button' onClick={() => disptch(addToCart(Products))}>Add to Cart</button>

//     //     <div className="Product-Details">
//     //       <li className='Details'>✅ 100% Organic and Non-GMO</li>
//     //       <li className='Details'>✅ Rich in Omega-3, Fiber, and Protein</li>
//     //       <li className='Details'>✅ Gluten-Free and Vegan-Friendly</li>
//     //       <li className='Details'>✅ Resealable Packaging for Freshness</li>
//     //     </div>

//     //   </div>


//     //   </div>

    
//     // </div>
//   )
// }

// export default ProductDetails

import React, { useState, useEffect } from "react";
import { MdStar } from "react-icons/md";
import { HiOutlineArrowCircleRight } from "react-icons/hi";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useParams } from "react-router-dom";
import { addToCart } from "../../../redux/CartSlice";
import Relatedproduct from "../related-product/Relatedproduct";

export default function ProductDetails() {
  const { id } = useParams();
  const location = useLocation();
  const dispatch = useDispatch();

  const storeItems = useSelector(s => s.products.items);
  const [product, setProduct] = useState(location.state?.item ?? null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!product) {
      // First try store
      const found = storeItems?.find(p => String(p.id) === String(id));
      if (found) {
        setProduct(found);
        return;
      }
      console.log(product);

      // Otherwise fetch
      const fetchSingle = async () => {
        setLoading(true);
        try {
          const res = await fetch(`https://fakestoreapi.com/products/${id}`);
          const data = await res.json();
          setProduct(data);
        } catch (error) {
          console.error("Error fetching product:", error);
        } finally {
          setLoading(false);
        }
      };

      fetchSingle();
    }
  }, [id, storeItems, product]);

   console.log(product);
  if (loading) return <div>Loading...</div>;
  if (!product) return <div>Product not found</div>;

  return (
  <div class="bg-gray-100">
  <div class="container mx-auto px-4 py-8 ">
    <div class="flex flex-wrap -mx-4">
     
      <div class="w-full md:w-1/2 px-4 mb-8">
        <img src={product.image} alt="Product"
                    class="w-full h-auto rounded-lg shadow-md mb-4" id="mainImage"/>
      </div>

      
      <div class="w-full md:w-1/2 px-4 flex flex-col justify-center h-[50vh]  space-y-4 ">
        <h2 class="text-3xl font-bold mb-2">{product.title}</h2>
        <p class="text-gray-600 mb-4">SKU: WH1000XM4</p>
        <div class="mb-4">
          <span class="text-2xl font-bold mr-2">${product.price}</span>
          <span class="text-gray-500 line-through">${(product.price * 35 / 100).toFixed(2)}</span>
        </div>
        <div class="flex items-center mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
            class="size-6 text-yellow-500">
            <path fill-rule="evenodd"
              d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
              clip-rule="evenodd" />
          </svg>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
            class="size-6 text-yellow-500">
            <path fill-rule="evenodd"
              d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
              clip-rule="evenodd" />
          </svg>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
            class="size-6 text-yellow-500">
            <path fill-rule="evenodd"
              d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
              clip-rule="evenodd" />
          </svg>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
            class="size-6 text-yellow-500">
            <path fill-rule="evenodd"
              d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
              clip-rule="evenodd" />
          </svg>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
            class="size-6 text-yellow-500">
            <path fill-rule="evenodd"
              d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
              clip-rule="evenodd" />
          </svg>
          <span class="ml-2 text-gray-600">{product.rating.rate} (120 reviews)</span>
        </div>
        <p class="text-gray-700 mb-6">{product.description}</p>

        <div class="flex space-x-4 mb-6 justify-around">
          <button onClick={() => dispatch(addToCart(product))}
                        class="bg-indigo-600 w-100 flex gap-2 items-center text-white px-36 py-2 rounded-md hover:bg-[#E2725A] focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                            stroke-width="1.5" stroke="currentColor" class="size-6">
                            <path stroke-linecap="round" stroke-linejoin="round"
                                d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                        </svg>
                        Add to Cart
                    </button>
        </div>

        <div>
         
        </div>
      </div>
    </div>
  </div>
   <h3 class="text-lg font-semibold mb-2">Related products: <Relatedproduct cartItem={product} /></h3>
</div>
  );
}