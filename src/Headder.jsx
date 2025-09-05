import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from './Addtocard'

const Headder = () => {
    const{cartItems}=useCart()
  return (
   <>
   <div className="headdet">
    <div className="imge">
        <img src='/src/assets/imagshop1.jpg' alt='its not found'  height={50} width={60}></img>
    </div>
    <div className="title">
        <Link to='/'>
        <h1>FESTIVAL-STOR</h1>
        </Link>
    </div>
    <div className="search">

        <input type='text' id='search' placeholder='search..'  ></input><i class="fa-brands fa-searchengin"></i>
    </div>
    <div className="sigin">
        <h2>sign-in /</h2>
        <h2>sign-out</h2>
    </div>
    <div className="card">
        <Link to='/cart'>
        <h2 id='card'>  <i class="fa-solid fa-cart-plus"></i>CART 
        <span style={{color:"white"}}>{cartItems.length}</span>
        </h2>
        </Link>
    </div>
    <div className="account">
        <Link to="/accounts">
       <p> <i class="fa-solid fa-user"></i></p><h4>ACCOUNTS</h4>
       </Link>
    </div>
    <div className="setings">
       
        <h1><i class="fa-solid fa-bars"></i>
        
        </h1>
    </div>
   </div>
   <div className="baner">
    <img src="/src/assets/thoranam7.jpg"></img>
   </div>
   </>
  )
}

export default Headder
