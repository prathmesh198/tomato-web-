import React, { useContext } from 'react'
import'./Cart.css'
import { Scontext } from '../../Context/Scontext'
export const Cart = () => {
  const{cartItem,food_list,removetoCart}=useContext(Scontext);
  return (
    <div classname="cart">
      <div className="cartitem">
        <div className="cart-title">
          <p>Item</p>
          <p>Title</p>
          <p>price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p className='cross'>Remove</p>
        </div>
        <br/>
        <hr />
        {food_list.map((item,index)=>{
          if(cartItem[item._id]>0){
            return(
                <div>  <div className='cart-item-title cart-title'>
                <img src={item.image} alt="" />
                <p>{item.name}</p>
                <p>{item.price}</p>
                <p>{cartItem[item._id]}</p>
                <p>{item.price*cartItem[item._id]}</p>
                <p>x</p>
                </div>
                <hr />
                </div>
             
              
              
            )
          }
        })}
      </div>
      </div>
  )
}
