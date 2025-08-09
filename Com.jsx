import React, { useState } from 'react'

function Com() {
    const [a,setlist]=useState(
        [
            {
                name:"Maju",
                age:16
            },
            {
                name:"Girish",
                age:22
            },
            {
                name:"Harish",
                age:25
            }
        ]
    )
    
    function handler(){
         setlist(a.filter((x)=>x.age>=18))
    }

  return (
    <div className='bg-amber-300 h-screen'>
        {
            a.map((ele)=>{
                return <div>
                    <p>{ele.name}</p>
                    <p>{ele.age}</p>
                </div>
            })
        }
        <button onClick={handler}>OK</button>
      
    </div>
  )
}

export default Com
