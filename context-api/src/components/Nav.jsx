import React from 'react'

const Nav = ({cartToggle}) => {
  return (
    <div className='flex h-16 bg-gray-500 justify-between justiy-items-center p-4'>
        <div>
            <img src="" alt="" />Logo
        </div>
        <div className='flex gap-12'>
            <h1 className='cursor-pointer' onClick={() => {cartToggle(false)}}>Home</h1>
            <h1 className='cursor-pointer' onClick={() => {cartToggle(true)}}>Cart</h1>
        </div>
        <div className='flex gap-5'>
            <button className='p-4 bg-blue-500'>+Add</button>
            <h1>Account</h1>
        </div>
      
    </div>
  )
}

export default Nav
