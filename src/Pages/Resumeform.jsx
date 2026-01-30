import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'



function Resumeform() {
  const [formData, setFormData] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) =>{
    e.preventDefault();
    console.log("FormData",formData)
    const response = await fetch('http://localhost:5000/api/saveresume',{
      method: 'POST',
      headers: { 'Content-Type': 'application/json'},
      body: JSON.stringify(formData)});
    if (response.ok){
      navigate('/Loginform');
     }
  };

  return (
    <>
    <form onSubmit={handleSubmit}>
      <div className='border-2 border-gray-500 px-2 py-2 rounded-lg bg-gray-200 mt-20 mx-130 shadow-lg shadow-gray-600 '>
        <h1 className='font-bold text-lg'>Create Resume</h1><br />
        <div className='space-y-2 text-center  '>
          
          <input
           type="text" 
           name='name' 
           value={formData.name}
           onChange={handleChange} placeholder='Full Name' className='border-2 bg-white rounded-md w-full border-gray-500  pl-1 py-2'/><br />
          <input 
           type="email" 
           name='email' 
           value={formData.email}
           onChange={handleChange} placeholder='Email' className='border-2 bg-white rounded-md w-full border-gray-500 pl-1 py-2'/><br />
          <input
           type="password"
           name='password' 
           value={formData.password}
           onChange={handleChange} placeholder='Password' className='border-2 bg-white rounded-md border-gray-500 w-full pl-1 py-2'/><br />
          <input
           type="number"
           name='number' 
           value={formData.number}
           onChange={handleChange} placeholder='Phone' className='border-2 rounded-md bg-white border-gray-500 w-full pl-1 py-2'/><br />
          <textarea
           type="text"
           name='education' 
           value={formData.education}
           onChange={handleChange} placeholder='Education' className='border-2 rounded-md bg-white border-gray-500 w-full pl-1 pt-2 pb-5'/><br />
          <textarea
           type="text"
           name='workexperience' 
           value={formData.workexperience}
           onChange={handleChange} placeholder='Work Experience' className='border-2 rounded-md bg-white border-gray-500 w-full pl-1 pt-2 pb-5'/><br />
          <div className='text-center'>
            <button
             type="submit" className=' bg-blue-500 px-5 py-1 rounded-lg w-full cursor-pointer text-white '>Save & Proceed to Login</button>
            <Link to={'/Loginform'} className='hover:underline'>Go to Login</Link>
          </div>
        </div>
      </div>
    </form>   
    </>
  )
}

export default Resumeform
