import React, { useContext, useState}  from 'react'
import Schedule from './components/Schedule'
import Task from './components/Task'
import Plans from './components/Plans'
import Form from './components/Form'
import { MyShop } from './context/MyContext'
import { NavLink, Route, Routes } from 'react-router'
import AppRoute from './router/AppRoute'
import Nav from './components/Nav'


const App = () => {
  // let {toggle, setToggle} =  useContext(MyShop);
  return (
    <div className='min-h-screen w-full bg-black text-white'>
      <Nav />
      <AppRoute />
      
    </div>
  )
}

export default App
