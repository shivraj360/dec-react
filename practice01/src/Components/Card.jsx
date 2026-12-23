import React from 'react'

const Card = () => {
  return (
    <div className='    h-48 w-full flex justify-between  items-center border gap-4'>
        <div className=' h-full w-full border'>
          <img src="" alt="" />
          <h1 className='text-5xl p-4'>120</h1>
          <h2 className='text-2xl p-4'> Total Students</h2>
        </div>
        <div className=' h-full w-full border'>
          <img src="" alt="" />
          <h1 className='text-5xl p-4'>8</h1>
          <h2 className='text-2xl p-4'> Total Courses</h2>
        </div>
    </div>
  )
}

export default Card