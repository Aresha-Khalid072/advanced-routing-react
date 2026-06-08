import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { Route, Routes } from 'react-router-dom'
import Product from './pages/Product'
import Home from './pages/Home'
import About from './pages/About'
import NotFound from './pages/NotFound'
import Men from './pages/Men'
import Women from './pages/Women'
import Courses from './pages/Courses'
import CourseDetail from './pages/CourseDetail'
import NavBar2 from './components/NavBar2'

const App = () => {
  return (
    <div className='h-screen bg-black text-white'>
      
      <Navbar/>
      <NavBar2/>
      <Routes>
        <Route path='/' element={<Home/>}/>
          <Route path='/about' element={<About/>}/>
          
          <Route path='/courses' element={<Courses/>}/>
          {/* dynamic routing */}
          {/* agar /courses/: id k baad kuch bhi likhein gy tou  course detail  open ho ga*/}
          <Route path='/courses/:id'   element={<CourseDetail/>}/>
          
          
       <Route path='/product' element={<Product/>}>
         <Route path='men' element={<Men/>}/>    
         <Route path='women' element={<Women/>}/>
        </Route>
            
            
      <Route path='*' element={<NotFound/>}/>
           
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
