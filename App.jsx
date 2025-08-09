import React from 'react'

// import NavBar from './NavBar.jsx'
//import Home from './Home.jsx'
//import Nagu from './Nagu.jsx'
//import Login from './Login.jsx'
import Rou from './Rou.jsx'
//import Rou1 from './Rou1.jsx'
import { BrowserRouter, Routes, Route } from "react-router";




function App() {

  return (
    <>
       {/*<BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/LoginPage' element={< Login/>}/>
          <Route path='/Nagu' element={<Nagu/>}/>
          
         
        </Routes>
        </BrowserRouter> */}
        <Rou/>
        
    </>
  )
}

export default App
