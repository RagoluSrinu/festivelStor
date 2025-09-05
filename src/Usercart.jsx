import React from 'react'
import { useCart } from './Addtocard'
import Headder from './Headder'
import { Link } from 'react-router-dom'
const Usercart = () => {


    const{cartItems,addtocart,removecart}=useCart()
  return (
    <>
    <Headder />
    <div id='cardbackground'>
         {  cartItems.map((item)=>{
                return(
                    <div className="cart-section">
<div className="cart-img">
    <img src={item.image}></img>
</div>
<div className="cart-details">
    <h3>{item.product}</h3>
    <h3>{item.price}</h3>
    </div>
    
    <div className="btns">
        <Link to='/payment'>
        <button>{item.price}</button>
        </Link>
        
        </div>
    
        <div className="remove">
            <button onClick={()=>removecart(item)}>REMOVE-CART</button>
        </div>
    </div>
         
                )
             })}
             
           
    </div>
    </>
            
  )
}

export default Usercart
