import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Resumeform from '../Pages/resumeform'
import { useState } from 'react'
import Loginform from '../Pages/Loginform'
import Resume from '../Pages/Resume' 



function Approuter() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Routes>
            <Route path='/' element={<Resumeform/>}/>
            <Route path='/Loginform' element={<Loginform/>}/>
            <Route path='/Resume' element={<Resume/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default Approuter