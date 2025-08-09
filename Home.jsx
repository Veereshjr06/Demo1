import React from 'react'
import {Link} from 'react-router'

export default function Home() {
  return (
    <div>
        <div>Home Page</div>
       <Link to='/Todo'>
            <button className='border-4 p-3 rounded-2xl'>Todo</button>
       
       </Link>

       <Link to='/Post'>
            <button className='border-4 p-3 rounded-2xl'>Post</button>
       </Link>

       <Link to='/Post'>
            <button className='border-4 p-3 rounded-2xl'>Post</button>
       </Link>
    </div>
  )
}

