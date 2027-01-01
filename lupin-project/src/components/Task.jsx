import React from 'react'
import { useNavigate } from 'react-router'

const Task = () => {
  let formNavigate = useNavigate();

  return (
    <div className='min-h-screen flex justify-center '>
      <div className= 'm-5  border  h-screen w-200'>
        <button
        onClick={()=>{formNavigate('/form')}}
         className='bg-orange-500 p-2 rounded-xl m-2'>+Add</button>
        <h1 className='text-center text-3xl'>DO || Die  because most powerfull thing is time & Power</h1>
        <div className='border mt-4 flex justify-between'>
            <div className='flex gap-4 p-2'>
                <h1 className='p-2'>ishe kar dalo </h1>
                <input type="checkbox" />
            </div>
            <div className='flex gap-2 p-2 '>
                <button className='cursor-pointer'>📝</button>
                <button className='cursor-pointer'>🥊</button>
            </div>
        </div>

      </div>
    </div>
  )
}

export default Task
