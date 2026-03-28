import React, { useState } from 'react'

function Button() {
    const [message,setMessage]=useState("");
  return (
    <div className='p-4 text-center'>
      <h1 className='text-blue-700 font-extrabold'>Three Buttons</h1>
    <button className='bg-amber-300 px-4 py-2 text-white m-1 rounded ' onClick={()=>setMessage("button1 clicked")}>1</button>
    <button className='bg-amber-700 text-white px-4 py-2 m-1 rounded' onClick={()=>setMessage("button2 clicked")}>2</button>
    <button className='bg-amber-900 text-white px-4 py-2 m-1 rounded' onClick={()=>setMessage("button3 clicked")}>3</button>
    <p className='mt-2 font-medium'>{message}</p>
   </div>
  )
}

export default Button