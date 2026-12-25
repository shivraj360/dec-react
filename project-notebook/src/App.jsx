import React, { useState } from 'react'
import Nav from "./components/Nav"
import Cards from './components/Cards'
import Day from './components/Day'
import Week from './components/Week'
import Month from './components/Month'
import Year from './components/Year'
import Schedule from './components/Schedule'

const App = () => {
  let [toggle, setToggle] = useState(true);
  return (
    <div className='bg-black text-white h-screen w-full '>
      <Nav />
      <div className='flex'>
        <Schedule />
        {/* <Day />
        <Week />
        <Month />
        <Year /> */}
      </div>
      
    </div>
  )
}

export default App
