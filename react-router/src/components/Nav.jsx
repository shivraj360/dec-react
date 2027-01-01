import React from 'react'
import Home from './Home'
import Contact from './Contact'
import About from './About'
import Login from './Login'
import { NavLink, Route, Routes } from 'react-router'

const Nav = () => {
  return (
    <div  >
        

        <div className='flex justify-between'>
            <div>
            <h1>LOGO</h1>
        </div>
        <div className='flex gap-6'>
            <NavLink to={'/'} > Home</NavLink>
            <NavLink to={'/about'} > About</NavLink>
            <NavLink to={'/contact'} > Contact</NavLink>
            

            
            
        </div>
        <div>
           <NavLink to={'/login'} > Login</NavLink>
        </div>
        </div>

        <Routes>
            <Route path='/' element={<Home/>} />
            <Route path='/about' element={<About/>} />
            <Route path='/contact' element={<Contact/>} />
            <Route path='/login' element={<Login/>} />
        </Routes>
        
        

    </div>
  )
}

export default Nav