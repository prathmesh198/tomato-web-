import React from 'react'
import './Exmeun.css'
import {menu_list} from"../../assets/assets"
export const Exmeun= ({category,setCategory}) => {
  return (
    <div className='Exmeun' id="Exmeun">
      <h1>Explore our Menu</h1>
      <p className='EXmeun-text'>choose your favorite food from our restaurant and enjoy a delicious meal at home. We offer a wide variety of dishes to satisfy every craving.</p>
     <div className="Exmeunlist">
      {menu_list.map((item,index)=>{
        return(
          <div  onClick={()=>setCategory(prev=>prev===item.menu_name?"All":item.menu_name)}key={index} className="EXmeun-item">
            <img  className={(category===item.menu_name?"active":"")}src={item.menu_image} alt="" />
            <p>{item.menu_name}</p>
          </div>
        )
      })}
     </div>
     <hr />
      </div>
  )
}
