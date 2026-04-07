import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from '../src/Pages/Home'
import Navbar from './Components/Navbar/Navbar'
import Footer from './Components/Footer/Footer'
import Login from './Pages/Login'
import Signup from './Pages/Signup'
import Features from './Components/Features/Features'
import FeaturedCars from './Components/FeaturedCars/FeaturedCars'

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<Login />} />
          <Route path='/signup' element={<Signup />} />
          <Route path='/cars' element={<FeaturedCars />} />
          <Route path='/about' element={<Features />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App