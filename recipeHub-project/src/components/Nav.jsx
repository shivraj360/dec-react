
import React, { useContext, useState } from 'react'

import { MyShop } from '../context/MyShop'

const Nav = () => {
    let { toggle, setToggle} = useContext(MyShop);
  return (
    <nav className="w-full h-16 bg-gray-900 border-b border-gray-800 px-8 flex items-center justify-between text-white">

      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-xl">
          🍔
        </div>
        <h1 className="text-2xl font-bold">
          Foody <span className="text-orange-500">Hub</span>
        </h1>
      </div>

      {/* Menu */}
      <div className="flex items-center gap-8 text-gray-400 font-medium">
        <a 
            onClick={()=>setToggle(false)}
            href="#" className="hover:text-orange-500 transition">
          Dashboard
        </a>
        <a 
         onClick={()=>setToggle(true)}
         href="#" className="text-orange-500">
          Add Food
        </a>
        <a 
            onClick={()=>setToggle(false)}
            href="#" className="hover:text-orange-500 transition">
          Food Menu
        </a>
        <a href="#" className="hover:text-orange-500 transition">
          Orders
        </a>
      </div>

      {/* Profile */}
      <div className="flex items-center gap-3">
        <div className="text-right">
          <h3 className="text-sm font-semibold">Admin</h3>
          <p className="text-xs text-gray-400">Restaurant Owner</p>
        </div>

        <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center font-bold">
          A
        </div>
      </div>

    </nav>
  )
}

export default Nav
