import React, { useEffect, useState } from 'react'
import './Navbar.scss'
import { Link } from 'react-router-dom'
import { CiDark, CiShoppingCart } from 'react-icons/ci' 
import { MdDarkMode } from "react-icons/md";
import { useSelector } from 'react-redux'
import Profile from '../Profile/Profile';

const Navbar = ({ getuserProfile }) => {

    const [loggin, setLogin] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem('token');
        setLogin(!!token);
    },[])


    const count = useSelector((state) => state.cart.items )
    console.log('count', count)
    const [theme, setTheme] = useState('light');
    const toggleTheme = () => {
        // setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
        // document.documentElement.classList.toggle('dark');
        // console.log('theme', theme)
        // localStorage.setItem('theme', theme === 'light' ? 'dark' : 'light');
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        document.documentElement.classList.toggle('dark', newTheme === 'dark');
        localStorage.setItem('theme', newTheme);
    };
    // Load the saved theme from localStorage on initial render
    useEffect(() => {
        const savedTheme = localStorage.getItem('theme') || 'light';
        setTheme(savedTheme);

  // Clean up both classes first
        document.documentElement.classList.remove('light', 'dark');
        document.documentElement.classList.add(savedTheme);
    }, []);


  return (
    <div className='Navbar'>
        <div className="container Nav-Container">
            <div className="Navbar-left">
                <ul className='link-group'>
                    <li className='hover-link'>
                        <Link className='Link' to={'/products?category=comic'}>Comic</Link>
                    </li>
                    <li className='hover-link'>
                        <Link className='Link' to={'/'}>Home</Link>
                    </li>
                    <li className='hover-link'>
                        <Link className='Link' to={'/form'}>Contact</Link>
                    </li>
                </ul>
            </div>
            <div className="Navbar-Center">
                <Link className='Navbar-logo' to={'/products?category=comic'}>LIME</Link> 
                 {/* {theme === 'light' ? (
                 <CiDark className='Navbar-icon' onClick={toggleTheme} />
                 ) : (
                 <MdDarkMode className='Navbar-icon' onClick={toggleTheme} />
                 )} */}
                {/* if (theme === 'light') {
                   <CiDark className='Navbar-icon' onClick={toggleTheme}/>
                } (theme === 'dark') {
                  <MdDarkMode className='Navbar-icon' onClick={toggleTheme}/>

                } else if (theme === 'dark') {
                  <MdDarkMode className='Navbar-icon' onClick={toggleTheme}/>
                } */}

            </div>
            <div className="Navbar-Rigth">
                <div className="Navbar-cart">
                    <Link to='/cart'>
                    <CiShoppingCart className='Navbar-icon'/>
                    </Link>
                    
                    <span className='Navbar-counter'>{count.length}</span>

                    
                </div>

               
                    
                
                 
            </div>
            <div>
                    {!loggin && <Link className='btn-primary mr-8' to='/form'>Sign up</Link>}
            {loggin && <Profile /> }
            </div>
            
            

               </div>
    </div>
  )
}

export default Navbar