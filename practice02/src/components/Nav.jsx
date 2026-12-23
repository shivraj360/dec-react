import React from 'react'

const Nav = ({setToggle}) => {
  return (
    <div className='flex w-full h-16 justify-between bg-gray-600 '>
      <img className='border rounded-full m-2' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAK4IhOUX4jpxg81uiCZreBBgSBmuVitwooH1ebzErVQ&s=10" alt="" />
      <div className='flex gap-6 pt-4'>
        <h1>Home</h1>
        <h1>About</h1>
        <h1>Contact</h1>    
      </div>
      <button onClick={() => {setToggle(prev => !prev)}} className='bg-blue-500 m-2 pl-4 pr-4 rounded-xl'>Create User</button>
    </div>
  )
}

export default Nav
