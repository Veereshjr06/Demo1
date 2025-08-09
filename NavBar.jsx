import React from 'react'
import { IoMenu } from "react-icons/io5";

const NavBar = () => {
  return (
    <div className='bg-amber-200 h-screen bg-[url(de.png)] bg-cover bg-right-top  '>
        <div className='flex flex-between  justify-between '><IoMenu size={30}/>
        
        <div className='bg-red-300'>Get List</div>
        </div>
        <div className='bg-blue-600 h-[50px]'></div>

      
      
    </div>
  )
}

export default NavBar
