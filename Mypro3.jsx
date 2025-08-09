import React from 'react'

export default function Mypro3(props) {
  return (
    <div>
      <div className='h-[17rem] w-[15rem]  bg-no-repeat'>
        <img src={props.image} alt=""/>
        <div>{props.name}</div>
        <p>{props.prise}</p>
        <div>{props.model}</div>
      </div>
      

    </div>
  )
}
