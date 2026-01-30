import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Loginform() {

   const [credentials, setCredentials] = useState({ email: '', password: ''});
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({ ...credentials,[e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) =>{
    e.preventDefault();
    console.log(credentials)
    const response = await fetch('http://localhost:5000/api/login',{method: 'Post',header: { 'Content-Type': 'application/json'},body: JSON.stringify(credentials)});
    if (response.ok){
      const data = await response.json();
      localStorage.setItem('userEmail', credentials.email);
      navigate('/Resume');
     }
     else{
      alert('Invalid credentials');
     }
  };
  return (
    <>
    <form action="" onSubmit={handleSubmit}>
        <div className='max-w-full mx-20'>
            <div className='border-2 bg-gray-200 border-gray-500 px-10 py-10 rounded-lg  space-y-2 mt-20 mx-130 shadow-lg shadow-gray-600 '>
                <div className='font-bold text-lg '>
                    <h1>Login form</h1>
                </div>
                <div className='text-center space-y-2'>
                  <input
                   type="email"
                   name='email'
                   value={credentials.email}
                   onChange={handleChange} placeholder='Enter Your Email' className='border-2 bg-white rounded-md w-full border-gray-500  pl-1 py-2'/>
                  <input
                   type="password"
                   name='password'
                   value={credentials.password}
                   onChange={handleChange} placeholder='Enter Your Password' className='border-2 bg-white rounded-md w-full border-gray-500  pl-1 py-2'/>
                  <button type="submit" className='font-bold text-xs text-white py-3 bg-blue-500 w-full mt-2 rounded-md'>SIGN IN</button>
                </div>
            </div> 
        </div>
    </form>
    </>
  )
}
export default Loginform
