import React from 'react'


const To1 = ({text}) => {
  return (
    <div className='bg-gray-500 h-20 flex flex-col justify-center  gap-4'>

        <div className='bg-green-200 w-[60vh] h-[8vh]  flex ml-100 '>
             <input type="Checkbox" />
            <h1 className='ml-20'>{text.name}</h1>
            <div className=' ml-40'>X</div>
           
        </div>
        
        
        
        
      
    </div>
  )
}

export default To1
