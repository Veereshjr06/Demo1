import React, { useEffect, useState } from 'react'
import Rou1 from './Rou1'

const Rou = () => {
    const [split,setSplit]=useState([])
    function fetchA()
    {
      fetch('https://jsonplaceholder.typicode.com/comments')
      .then(response =>{return response.json()})
      .then(json => setSplit(json))
      .catch(w =>console.log(w))
    }
    useEffect(()=>{
        fetchA()
    },[]
  )     
  return <>
    {
        split.map(e=>{
          return<>
              <div className='bg-red-500 h-90 w-130 flex flex-col justify-center items-center'>
                <div className='h-auto'>User Id:{e.postId}</div>
                <div className='h-auto'>Id:{e.id}</div>
                <div className='h-auto'>Tittel:{e.name}</div>
                <div className='h-auto'>Body:{e.email}</div>
                <div className='h-auto'>Body:{e.body}</div>

              </div>
          
          </>
        })
    }
  
  
  </>
 
  
}

export default Rou
