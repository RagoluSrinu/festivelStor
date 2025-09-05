import React, { useEffect } from 'react'

const Qurscanner = () => {
    useEffect(()=>{
document.getElementById("pai").addEventListener("click",function(e){
    e.preventDefault()
    document.getElementById("img1").style.display="block"
})
document.getElementById("pai").addEventListener("dblclick",function(e){
    e.preventDefault()
    document.getElementById("img1").style.display="none"
})
    },[])
  return (
    <>
    <div className="scannersection">
    <div className="scanner">
        <h1>Scann and Pay</h1>
        <img src='/src/assets/scanner.jpg'height={500}></img>
    </div>
    <div className="paydetiles">
        <h2>Detiles</h2>
        <img id='pai'   src='/src/assets/arrow.gif' height={80}></img>
        
        <img  id='img1'  style={{display:"none"}}  src='/src/assets/process1.gif' height={300}></img>
    </div>
    </div>
    </>
  )
}

export default Qurscanner
