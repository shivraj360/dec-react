import React, { useContext, useState } from 'react'
import Nav from './components/Nav'
import Form from './components/Form'
import FoodMenu from './components/FoodMenu'
import { MyShop } from './context/MyShop'

const App = () => {
  let {count, setCount, toggle} = useContext(MyShop);
  
  return (
    <div className='min-h-screen w-full bg-black text-white'>

      
      <Nav />

      {toggle ? <Form /> : <FoodMenu /> }
      
     
    </div>
  )
}

export default App