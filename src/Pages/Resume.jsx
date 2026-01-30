import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Resume() {
  const [resume, setResume] = useState(null);
  const navigate = useNavigate();

  useEffect(() => 
  {
    const email = localStorage.getItem('userEmail');
    if(!email){
      navigate('/');
      return;
    }
  const fetchResume = async () =>
  {
    const response = await fetch(`http://localhost:5000/api/resume/${email}`);
    const data = await response.json();
    setResume(data);
  };
   fetchResume();
  },[]);


 const handlePrint =() => {
  window.print();
 };
  
  
  const handleLogout = () => {
    localStorage.removeItem('useEmail');
    navigate('/');
  };

  if(!resume) return <div>LOADING.....</div>;

  
  return (
    <>
    
        <div className="max-w-full mx-20 shadow-gray-400 shadow-lg">
          <div className='bg-gray-400 rounded-lg mt-20'>
            <div className='text-center font-bold text-3xl text-white py-5 text-shadow-gray-600 shadow-lg'>
                <h1>Resume Builder</h1>
            </div>
          </div>
          <div className="border-2 rounded-lg  bg-gray-200 text-xl text-gray-700 font-bold pl-30 py-30 space-y-3 ">
            <h1>{resume.name}</h1>
            <h1>{resume.email}</h1>
            <h1>{resume.password}</h1>
            <h1>{resume.number}</h1>
            <h1>{resume.education}</h1>
            <h1>{resume.workexperience}</h1>
            <div>
              <hr className="mt-20 mb-5 w-275"/>
             <button onClick={handlePrint} className="border-2 mr-220 text-white shadow-lg hover:shadow-gray-500 font-bold text-xl cursor-pointer bg-gray-400 rounded-lg px-8 py-5 " >Print</button>
             <button onClick={handleLogout} className="border-2  text-white font-bold text-xl shadow-lg hover:shadow-gray-500 cursor-pointer bg-gray-400 rounded-lg px-5 py-5 " >Logout</button>
             <hr className="w-275 mt-5" />
            </div>
          </div>
          
        </div>
  
    </>
  );
}
export default Resume