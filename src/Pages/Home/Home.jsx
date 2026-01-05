import React, { useState } from 'react'
import './Home.css'
import { Header } from '../../Header/Header'
import { Exmeun } from '../../Componets/Ex-Meun/Exmeun'
import { Fooddisplay } from '../../Componets/Fooddisplay/Fooddisplay'
import { Appdown } from '../../Componets/Appdownload/Appdown'
export const Home = () => {
  const [category,setCategory]=useState('All');
  return (
    <div>
        <Header/>
        <Exmeun category={category} setCategory={setCategory}/>
        <Fooddisplay category={category}/>
        <Appdown/>
    </div>
  )
}
