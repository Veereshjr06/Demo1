import React, { useRef, useState } from 'react'
import To1 from './To1.jsx'

const To = () => {

  const [task,setTask]=useState([
    {
      name:"Home",
      state:false
    }
  ])
  const v=useRef("text")
  function clickhandelr(){
    let  bw=v.current.value;
    setTask([...task,{
      name:bw
    }])
  }
 
  return (
    <div className='bg-gray-500 '>
        <div className='bg-purple-400 w-[50vw] h-[15vh] flex justify-center ml-80   text-5xl '>TO-DO LIST</div>
        <div className='flex gap-2'>        
        <input className='bg-purple-200 w-[30vw] h-[10vh] flex justify-center ml-80 mt-14 text-3xl'htmlFor="text" ref={v} type="text" /> 
        <button className='bg-purple-200 w-[10vw] h-[10vh] flex ml-20 mt-14 text-4xl justify-center' onClick={clickhandelr}>+</button>
        </div>
        <div className='h-screen w-300 bg-gray-500 over-flow-y-scroll'>
          {
             task.map(elm=>{
              return<>
              <To1 text={elm}/>
              </>
             })
          }
        </div>

        
    </div>
  )
}

export default To
