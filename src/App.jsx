
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './Components/pages/Home/Home'
import Category from './Components/pages/Category/Category'
import ProductDetails from './Components/pages/Productdetails/ProductDetails'
import Navbar from './Components/navbar/Navbar'
import Footer from './Components/Footer/Footer'
import Hero from './Components/hero/Hero'
import Cart from './Components/pages/Cart/Cart'
import Form from './Components/From/Form'
import Chatbot from './Components/Chat-bot/Chatbot'




function App() {
 

  return (
    
    <div className='App'>
      
    <Navbar/>
    <Routes>
      
      <Route path='/' element={<Home/>}/>
      <Route path='/cart' element={<Cart/>}/>
      <Route path='/form' element={<Form/>}/>
      <Route path='/chatbot' element={<Chatbot/>}/>
      <Route path="/product/:id" element={<ProductDetails />} />

    </Routes>
    <Footer/>
    </div>
  )
}

export default App
