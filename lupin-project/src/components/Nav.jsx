import React from 'react'
import { NavLink } from 'react-router'

const Nav = () => {
  return (
    <div className='h-12 bg-gray-800 flex justify-between'>
        <div>
          <h1>Logo</h1>
        </div>
        <div className='flex gap-6 p-4'>
          <NavLink   to={'/schedule'} >Schedule</NavLink>
          <NavLink to={'/task'} >Task</NavLink>
          <NavLink to={'/plans'} >Plans</NavLink>
          
        </div>
        <div>
          <h1>profile</h1>
        </div>
      </div>
  )
}

export default Nav
