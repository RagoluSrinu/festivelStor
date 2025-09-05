import React from 'react'
import { Link } from 'react-router-dom'

const Cashondelivery = () => {
  return (
<>
<div id='cashback'>
<div className="order">
    <div className="topsection">
    <div className="orderimg">
        <img src='/src/assets/suc.gif' height={100}></img>
    </div>
    <div className="ordersu">
        <h1>Order</h1>
    </div>
    <div className="succimg">
        <img src='/src/assets/success.gif' height={80}></img>
    </div>
    </div>
    <div className="payss">
        <img src='/src/assets/success1.gif'></img>
    </div>
    <div className="statemente">
        <h1>Order Placed Successfully</h1>
        <Link to="/">
        <h2>EXIT</h2>
        </Link>
    </div>
</div>
</div>


</>
  )
}

export default Cashondelivery
