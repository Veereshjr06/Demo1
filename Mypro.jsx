import React from 'react'
import { TbCarSuvFilled } from "react-icons/tb";
import { IoCarSport } from "react-icons/io5";
import { FaBabyCarriage } from "react-icons/fa";

const Mypro = () => {
  return (
    <div className='bg-black h-[100vh] bg-[url(ve.jpeg))] bg-no-repeat bg-cover bg-bottom'>
         
        <div className='text-white h-150 w-300 text-2xl italic  flex flex-col items-center justify-center text-center justify-items-center gap-3'> 
            <div className='justify-center mr-200 text-6xl'>OUR FLEET</div>
            <div className='h-120 justify-center items-center text-2xl p-20  '>
               Looking for an unfrogettabble experience? Get  behind the wheet of one of our many exotic cars for rent. Ferraris,Lamborghinis,Aston
               Martins Bentieys.... We have them all in the fleet with the best pricing guaranteed and more free mites included it .If it's speed, gorgeous looks
               and the unmistakable roar of a race inspired engine that you're after, BoysToys has your dream car ready and waiting Exotic Car Rental...     
            </div>
            <div className='h-120 w-400 flex items-center justify-center gap-40  text-black'> <button className='rounded-3xl h-10 w-50 bg-amber-600'> Veiw all cars</button>
            <h1 className='flex gap-0.5'><TbCarSuvFilled size={40}/>SUV</h1>
             <h1 className='flex gap-0.5' ><IoCarSport size={40}/>LUXURY</h1>
             <h1 className='flex gap-0.5'><FaBabyCarriage size={40}/>SPORTCAR</h1>
              
            </div>
            
            
        </div>
        
        
      
    </div>
  )
}

export default Mypro
