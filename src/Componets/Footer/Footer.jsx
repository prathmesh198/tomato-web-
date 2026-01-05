import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'
export const Footer = () => {
  return (
    <div className='footer' id="footer">
        <div className="footercon">
            <div className="footercon-left">
                <img src={assets.logo} alt="" />
                <p> choose your favorite food from our restaurant and enjoy a delicious meal at home. We offer a wide variety of dishes to satisfy every craving.</p>
                 <div className="footersocial-item">
                    <img src={assets.facebook_icon}alt="" />
                      <img src={assets.twitter_icon}alt="" />
                        <img src={assets.linkedin_icon}alt="" />
                 </div>
            </div>
     
            <div className="footercon-center">
                <h2>Company</h2>
                <ul>
                    <li>Home</li>
                    <li>About us</li>
                    <li>Delivery</li>
                    <li>privary Policy</li>
                </ul>
            </div>
                   <div className="footercon-rigth">
                    <h2>Get in Touch</h2>
                    <ul>
                        <li>+1-1254845448</li>
                        <li>dahffgahghagg@gmail.com</li>
                    </ul>
                   </div>
        </div>
      <hr />
        <p className='footer-copyrigth'>
            copyrigth @ 2025 by Food Delivery  All Right Reserved
        </p>
    </div>
  )
}
