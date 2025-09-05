import React from 'react'
import { Link } from 'react-router-dom'

const Accountpage = () => {
  return (
    <>
    
    <div className="ordersection">
        <h3   id='orderone'><i class="fa-solid fa-box-open"></i>Orders</h3>
        
        <h3   id='orderone'><i class="fa-solid fa-heart"></i>Wishlist</h3>
        
    </div>
    <div className="ordersection">
        <h3 id='ordertwo'><i class="fa-solid fa-gift"></i>Coupons</h3>
        <h3     id='ordertwo'><i class="fa-solid fa-headset"></i>Help Center</h3>
    </div>
    <div className="accountsetings">
        <h2>Account Settings</h2>
        <h4><i class="fa-solid fa-cart-plus"></i> Festivel Plus</h4>
        <h4><i class="fa-solid fa-user"></i> Edit Profile</h4>
        <Link to="/address">
        <h4> <i class="fa-solid fa-map-location-dot"></i>Save Addresses</h4>
        </Link>
        <h4>  <i class="fa-solid fa-language"></i>Select Language</h4>
        <h4> <i class="fa-solid fa-bell"></i>Notification Settings</h4>
        <h4> <i class="fa-solid fa-shield-halved"></i>Privacy Center</h4>
    </div>
    </>
  )
}

export default Accountpage
