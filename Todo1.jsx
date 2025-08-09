import React from 'react'

function Todo1(obj) {

    
   
    


    return (
        <>

            <div className='h-[10vh] w-[40vw] bg-gray-400 rounded-2xl  border-2 '>
                <div className='h-[10vh] w-[40vw] flex items-center'>
                    <input id={obj.ind} type="checkbox" name=""  className='border-2  h-[4vh] w-[2vw] ml-3 mr-3 ' 
                    checked={obj.checkStatus} 
                    onChange={(eve) =>{
                        obj.functionHandler(eve.target.id)
                    }}  />
                    <div className='w-[32vw] text-2xl'>{obj.name}</div>
                    <div className=' h-[10vh] w-[4vw] rounded-tr-2xl rounded-br-2xl flex items-center justify-center text-4xl'>X</div>
                   
                </div>
            </div>
            

        </>

    )
}

export default Todo1