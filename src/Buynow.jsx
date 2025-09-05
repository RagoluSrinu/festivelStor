import React from 'react'
import { Link } from 'react-router-dom'

const Buynow = () => {
  return (
    <>
    
    <div className="paymentmethid">
       <h1 style={{color:"lightgreen"}}>Payment Method</h1>
       <h2 style={{color:"lightgreen"}}>Festival UPI</h2>
       
       <div className="payphone">
        
        
        
       <Link to="/scanner">
            <h1>Phone Pay</h1>
            </Link>
              <img src='/src/assets/phonepay.png'  height={30}></img>
        
       </div>
       
       
       <div className="payphone">
        
        
        
       <Link to="/scanner">
            <h1>Google Pay</h1>
            </Link>
              <img src='/src/assets/googlepay.webp'  height={30}></img>
        
       </div>
      
       
        <div className="payphone">
        
      
        
       <Link to="/scanner">
            <h1>Paytem</h1>
            </Link>
            
            
              <img src='/src/assets/paytem.png'  height={40}></img>
          
        
       </div>
        <div  id='cashh' className="payphone">
        
      
        
       <Link to="/order">
            <h1>Cash on delivery</h1>
            </Link>
            
            
            
              <img   id='cash' src='/src/assets/cash.gif'  height={40}></img>
          
        
       </div>
       
    </div>
    
    
    
    </>
  )
}

export default Buynow
