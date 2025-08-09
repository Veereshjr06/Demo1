import React, { useState } from 'react'

const Calc = () => {

    const [num,setnum]=useState()


    function cla(e)
    {
        let temp=e.target.innerText;
        if(temp=="=")
        {
            setnum(eval(num))
        }
        else if(temp=="Ac")
        {
            setnum("")
        }
        else if(temp=="Del")
        {
            setnum(num.slice(0,num.length-1) )
        }
        else
        {
            setnum(num+temp)
        }
    }

  return (
    <div className='bg-amber-400 grid sm:grid-row-6 sm:grid-cols-4 h-screen gap-2'>
        <div className='bg-white  col-span-3 ml-100 h-40'>{num}</div>
        <div className='bg-green-300 col-span-2' onClick={cla}>Ac</div>
        <div className='bg-pink-300 col-span-2' onClick={cla}>Del</div>
        <div className='bg-red-300 row-span-3'onClick={cla}>1</div>
        <div className='bg-red-300 row-span-3'onClick={cla}>2</div>
        <div className='bg-red-300 row-span-3'onClick={cla}>3</div>
        <div className='bg-red-300 row-span-3'onClick={cla}>+</div>
        <div className='bg-red-300 row-span-3'onClick={cla}>4</div>
        <div className='bg-red-300 row-span-3'onClick={cla}>5</div>
        <div className='bg-red-300 row-span-3'onClick={cla}>6</div>
        <div className='bg-red-300 row-span-3'onClick={cla}>-</div>
        <div className='bg-red-300 row-span-3'onClick={cla}>7</div>
        <div className='bg-red-300 row-span-3'onClick={cla}>8</div>
        <div className='bg-red-300 row-span-3'onClick={cla}>9</div>
        <div className='bg-red-300 row-span-3'onClick={cla}>/</div>
        <div className='bg-red-300 row-span-3'onClick={cla}>%</div>
        <div className='bg-red-300 row-span-3'onClick={cla}>.</div>
        <div className='bg-red-300 row-span-3'onClick={cla}>0</div>
        <div className='bg-red-300 row-span-3'onClick={cla}>=</div>
    
    </div>
  )
}

export default Calc
