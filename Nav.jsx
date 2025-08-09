import React from 'react'
import { SiHomebrew } from "react-icons/si";
import { BiBookHeart } from "react-icons/bi";
import { MdTipsAndUpdates } from "react-icons/md";
import { MdSportsHandball } from "react-icons/md";
import { GiHypersonicBolt } from "react-icons/gi";
import { GiMusicalKeyboard } from "react-icons/gi";
import { TbMessageCircleHeart } from "react-icons/tb";
import { MdAdminPanelSettings } from "react-icons/md"
import { GiFishBucket } from "react-icons/gi";
import { MdEditNotifications } from "react-icons/md";
import { FaBookDead } from "react-icons/fa";
import { LuTicketsPlane } from "react-icons/lu";
import { IoMdMailUnread } from "react-icons/io";


const Nav = () => {
  return (
    
    <div className='bg-amber-300 h-[100vh]'>    
        <div className='flex'>
        <div className=' bg-amber-100 h-[50px] w-[90vw] '>    
          <div className='flex justify-center p-5'>         
            <div className='bg-green-300 h-40 w-60 ml-10 mt-50 '> <IoMdMailUnread size={40}/>Member Onsite</div>
            <div className='bg-green-300 h-40 w-60 ml-10 mt-50'> <IoMdMailUnread size={40}/>Unpaid Invoices</div> 
            <div className='bg-green-300 h-40 w-60 ml-10 mt-50'>  <IoMdMailUnread size={40}/>Unread Messages</div>
            <div className='bg-green-300 h-40 w-60 ml-10 mt-50'><LuTicketsPlane size={40}/>Your Tickt</div> 
           </div>
           <div className='flex gap-2 justify-end '>
              <div className='bg-red-600 rounded-2xl h-15 w-[60px] flex items-center justify-center' >+</div>
              <div className='bg-red-600 rounded-2xl h-15 w-[60px] flex items-center justify-center' >-</div>
           </div>
        </div>
        <div className='flex flex-row bg-amber-700 gap-3 '>
            <GiFishBucket size={30}/>
            <FaBookDead size={30}/>
            <MdEditNotifications size={30}/>
        </div>
        </div>
        <div className='border-2 mb-2.5 bg-pink-300 h-[90vh] w-[50px]  grid gap-2' >
        <SiHomebrew size={30} />
        <BiBookHeart size={30}/>
        <MdTipsAndUpdates size={30} />
        <MdSportsHandball size={30}/>
        <GiHypersonicBolt size={30}/>
        <GiMusicalKeyboard size={40}/>
        <TbMessageCircleHeart size={40}/>
        <MdAdminPanelSettings size={40}/>                       
        </div>
    </div>
  )
}

export default Nav

