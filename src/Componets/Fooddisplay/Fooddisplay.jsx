import React, { useContext } from 'react'
import './Fooddisplay.css'
import { Scontext } from '../../Context/Scontext'
import { Fooditem } from '../Fooditem/Fooditem';
export const Fooddisplay = ({category}) => {
    const {food_list}=useContext(Scontext);
  return (
    <div className='fooddisplay' id="fooddisplay">
        <h2>Top Dishes near you</h2>
        <div className="fooddisplaylist">
          {food_list.map((item,index)=>{
            if(category==="All"||category===item.category){
                return <Fooditem key={index} id={item._id} name={item.name} description={item.description} price={item.price} image={item.image}/>
            }
            

          
          })}
        </div>
    </div>
  )
}
