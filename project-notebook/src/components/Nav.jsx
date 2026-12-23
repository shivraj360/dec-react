import React from 'react'

const Nav = () => {
  return (
    <div className=' h-16 w-full flex justify-between border'>
        <div className='h-12 w-12 ml-4 rounded-full border'>
            <img className=' h-12 rounded-full w-12' src="https://static.vecteezy.com/system/resources/thumbnails/065/682/802/small/boy-wearing-a-headset-logo-design-free-vector.jpg" alt="" />
        </div>
        <div className='flex gap-4 items-center justify-between'>
            <h1 onClick={() => {console.log("shivraj  ")}} className='border cursor-pointer  p-2 rounded-xl bg-orange-500'>Day</h1>
            <h1 className='border cursor-pointer  p-2 rounded-xl bg-orange-500' p-2 rounded-xl bg-orange-500> Week</h1>
            <h1 className='border  cursor-pointer p-2 rounded-xl bg-orange-500'>Month</h1>
            <h1 className='border  cursor-pointer p-2 rounded-xl bg-orange-500'>year</h1>
        </div>
        <div className='flex'>
             <button className='m-4 bg-green-800 pl-6 pr-6 rounded-xl'>+Add</button>
             <div className='m-2 h-12 w-12 bg-red-700 rounded-full'>

             </div>
        </div>
       
      
    </div>
  )
}

export default Nav
