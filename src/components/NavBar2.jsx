import React from 'react'
import { useNavigate } from 'react-router-dom';

const NavBar2 = () => {
   
     let navigate= useNavigate();
  return (
    <div className='px-3 py-2 bg-cyan-800'>
        <button onClick={()=>{
    navigate('/')
  }}  className=' bg-amber-500 font-medium px-5 py-2 rounded m-2 cursor-pointer active:scale-95'>
    Return To Home Page
  </button>


       <button onClick={()=>{
    navigate(-1)
  }}  className=' bg-amber-500 font-medium px-5 py-2 rounded m-2 cursor-pointer active:scale-95'>
    Back
  </button>


    <button onClick={()=>{
    navigate(+1)
  }}  className=' bg-amber-500 font-medium px-5 py-2 rounded m-2 cursor-pointer active:scale-95'>
    Next
  </button>
      
    </div>
  )
}

export default NavBar2
