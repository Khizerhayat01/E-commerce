import React from 'react'
import axios from 'axios'
import './profile.scss'
import { useState, useEffect } from 'react'

const Profile = (props) => {

    const [data, setData] = useState('')
    

    const handleSignOut = () => {
        localStorage.removeItem('token');
        setData('');
        console.log('User signed out');
    }

 const getuserProfile = () =>  {

    const auth = {
        headers: {
            'Authorization': `Bearer ${JSON.parse(localStorage.getItem('token'))}`
        }
    }

    axios.get('https://api.escuelajs.co/api/v1/auth/profile', auth)
    .then(res => {
        console.log('User Profile:', res.data);
        setData(res.data);
    }
). catch(err => {
        console.error('Error fetching user profile:', err);
    });


}

  useEffect(() => {
    const fetchProfile = async () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        getuserProfile();
      } catch (err) {
        console.error('Error fetching profile:', err);
      }
    } else {
      alert('Please log in to view your profile');
    }
  };

  fetchProfile();
},[])

    


  return (
    <div className='profile'>
      
       { data && (
          <>
          
            <p style={{color: 'white'}} className='mr-2'>User Profile: {data.name}</p>
            <img src={data.avatar} className='mr-8' alt="" srcSet="" width="50px" height="50px" />
            <button onClick={handleSignOut} className='mr-2'>Sign Out</button>
          </>
        )}

    </div>
  )
}



export default Profile
