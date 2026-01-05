import React, { useState } from 'react'
import './Login.css'
import { assets } from '../../assets/assets'
export const Login = ({setShowlogin}) => {
    const [crrstate,setCrrstate]=useState("Sign up")
  return (
    <div className='login'>
      <from className="logincon">
        <div className="logintitle">
            <h2>{crrstate}</h2>
            <img  onClick={()=>setShowlogin(false)} src={assets.cross_icon} alt="" />
        </div>
        <div className="logininput">
            {crrstate==="Login"?<></>: <input type="text" placeholder='your Name' required />}
           
            <input type="email" placeholder='your email'required />
            <input type="password" placeholder=' password'required />
            <button>{crrstate==="Sign up"?"create  account":"Login"}</button>
            <div className="logincondition">
                <input type="checkbox" required />
                <p>by contiuning </p>
            </div>
            {crrstate==="Login"?  <p>create new account <span onClick={()=>setCrrstate("Sign up")}>Click here </span></p>:
            <p>Already have account?<span onClick={()=>setCrrstate("Login")}>Login here</span> </p>}
          
       

          
        </div>
      </from>
    </div>
  )
}
