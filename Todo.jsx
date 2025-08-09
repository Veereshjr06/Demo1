import React, { useRef, useState } from 'react'
import Todo1 from './Todo1'

function Todo() {
    const [getlist, setlist] = useState(
        [
            {
                name: "Maju",
                status: false
            },
            {
                name: "Girish",
                status: true
            },

        ]
    )

   
    const ele = useRef("")

    function display() {
        console.log(ele.current.value)
        let inputVal = ele.current.value
        setlist([...getlist,
            {
                name:inputVal,
                status:false
            }
        ])
    
    }
    
    function onChangeHandler(ind)
    {
        console.log(ind)
        setlist(li =>(
            li.map((ele,index) =>{
                if(ind == index)
                {
                    return {...ele,status:!ele.status}
                }
                else{
                    return ele
                }
            })
        
        ))
        
    }
    function onDelete(del){
        console.log(del)
        setlist()
    }



    return (
        <div className='w-[100vw] h-[100vh] flex flex-col items-center mt-5   '>
            <div className='bg-blue-400 w-[40vw] h-[8vh] flex items-center justify-center font-bold text-4xl'>TO-DO LIST</div>
            <div className='flex h-[10vh] border-2 w-[40vw]'>
                <input ref={ele} type="text" placeholder='Enter a name ' className=' w-[35vw] text-2xl' />
                <div className='bg-green-200 w-[5vw] font-bold text-4xl flex items-center justify-center' onClick={display}>+</div>
            </div>
            <div className=' h-[70vh] w-[40vw] flex mt-2 items-center flex-col gap-2'>

                {
                    getlist.map((e ,index) =>{
                        return <Todo1 name={e.name} ind={index} checkStatus={e.status} functionHandler={onChangeHandler} />
                    })
                }
            </div>
        </div>
    )
}

export default Todo