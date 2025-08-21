import axios from "axios";
import { useState } from "react"


const Form = () => {

    const [email, setEmail] = useState();

    const [password, setPassword] = useState();

    const handleSubmit = (e) =>  {
        e.preventDefault();
        const  formData = {
            email: email,
            password: password
        };
        setEmail("");
        setPassword("");
        console.log('Form Data:', formData);   
    
      axios.post(' https://api.escuelajs.co/api/v1/auth/login', formData)
    .then(response => {
      localStorage.setItem('token', JSON.stringify(response.data.access_token));
      window.location.reload();

        console.log('Login successful:', response);
    })
    .catch(error => {
        console.error('Login failed:', error);
    });

    }

  

  return (
    <div class="p-[16rem] bg-white rounded-lg shadow-md dark:bg-gray-800 border border-white round-lg" >
         <form onSubmit={handleSubmit} className="max-w-sm mx-auto p25 border border-white round-lg p-6 rounded-[13px]">
  <div className="mb-5">
    <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your email</label>
    <input
      type="email"
      value={email || ""}
      onChange={e => setEmail(e.target.value)}
      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
      placeholder="name@flowbite.com"
      required
    />
  </div>
  <div className="mb-5">
    <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your password</label>
    <input
      type="password"
      value={password || ""}
      onChange={e => setPassword(e.target.value)}
      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
      required
    />
  </div>
  <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Submit</button>
</form>
    </div>
  )
}

export default Form

