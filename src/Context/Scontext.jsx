import { createContext, useEffect, useState } from "react";
import { food_list } from "../assets/assets";
export  const Scontext=createContext(null)
 const Scontextprovider=(props)=>{
const[cartItem,setcarItem]=useState({})
const addtoCart=(itemId)=>{
    if(!cartItem[itemId]){
        setcarItem(prev=>({...prev,[itemId]:1}));
    }else{
        setcarItem(prev=>({...prev,[itemId]:prev[itemId]+1}));
    }
}
const removetoCart=(itemId)=>{
      setcarItem(prev=>({...prev,[itemId]:prev[itemId]-1}));
}
useEffect(()=>{
console.log(cartItem);

},[cartItem])

 const contextValue={
     food_list,
     cartItem,
     setcarItem,
     addtoCart,
     removetoCart
 }
 return(
    
    <Scontext.Provider value={contextValue}>
        {props.children}
    </Scontext.Provider>
 )
}
export default Scontextprovider;