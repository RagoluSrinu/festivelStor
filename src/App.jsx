import React from 'react'

import "./App.css"
import Landingpage from './Landingpage'
import { Route, Routes } from 'react-router-dom'
import Singlepage from './Singlepage'
import Usercart from './Usercart'
import Accountpage from './Accountpage'
import Saveaddress from './Saveaddress'
import Buynow from './Buynow'
import Qurscanner from './Qurscanner'
import Cashondelivery from './Cashondelivery'

const App = () => {
  return (
   <>
   <Routes>
  <Route path='/' element={<Landingpage />}></Route>
  <Route path='/product/:id' element={<Singlepage />}></Route>
  <Route path='/cart' element={<Usercart />}></Route>
  <Route path='/accounts' element={<Accountpage />}></Route>
  <Route path='/address' element={<Saveaddress />}></Route>
  <Route path='/payment'  element={<Buynow />}></Route>
  <Route path='/scanner' element={<Qurscanner />}></Route>
  <Route path='/order' element={<Cashondelivery />}></Route>
  </Routes>
   </>
  )
}

export default App
