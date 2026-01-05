import React from 'react'
import './Appdown.css'
import { assets } from '../../assets/assets'
export const Appdown = () => {
  return (
    <div className='Appdown' id="Appdown">
        <p>for better Experience Download <br/> Tomato App</p>
        <div className="appdown-plat">
          <img src={assets.play_store} alt="" />
          <img src={assets.app_store} alt="" />
        </div>
    </div>
  )
}
