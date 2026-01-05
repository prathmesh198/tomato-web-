import React, { useContext, useState } from 'react'
import './Fooditem.css'
import { assets } from '../../assets/assets'
import { Scontext } from '../../Context/Scontext'
export const Fooditem = ({id,price,name,description,image}) => {
   
    const{addtoCart,removetoCart,cartItem}=useContext(Scontext);
     
     
    
     
  return (
    <div className='Fooditem'>
        <div className="fooditem-container">
            <img className='foodimg' src={image} alt="" />
            {
                !cartItem?<img  className='add' onClick={()=>addtoCart(id)}src={assets.add_icon_white} alt=""/>:<div className='foodcounter'><img onClick={()=>removetoCart(id)} src={assets.remove_icon_red}alt="" /> <p>{cartItem[id]}</p> <img  onClick={()=>addtoCart(id)} src={assets.add_icon_green} alt="" /></div>
            }
        </div>
        <div className="food-info">
            <div className="food-item-name-rate">
                <p>{name}</p>
                <img src={assets.rating_starts} alt="" />
            </div>
            <p className="food-description">
                {description}
            </p>
            <p className="foodprice">
                ${price}
            </p>
        </div>
    </div>
  )
}
