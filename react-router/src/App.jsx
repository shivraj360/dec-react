import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router";
import Nav from './components/Nav';
const App = () => {
  return (
    <div className='min-h-screen w-full bg-black text-white'>
      <Nav />
    </div>
  )
}

export default App