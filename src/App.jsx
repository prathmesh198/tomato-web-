import React, { useState } from 'react'
import { Navbar } from './Componets/Navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import { Home } from './Pages/Home/Home'
import { Cart } from './Pages/Cart/Cart'
import { Place } from './Pages/Placeorder/Place'
import { Footer } from './Componets/Footer/Footer'
import { Login } from './Componets/Login/Login'


export const App = () => {
  const [showlogin,setShowlogin]=useState(false);
  return (
    <> 
    {showlogin?<Login setShowlogin={setShowlogin} />:<></>}
    <div className='app'>
        <Navbar showlogin={showlogin} setShowlogin={setShowlogin}/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/Order' element={<Place/>}/>
     
      </Routes>
    
    </div>
    <Footer/></>
   
  )
}

