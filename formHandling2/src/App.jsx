import React, { useState } from 'react'
import Login from './Login'
import Register from './Register'

const App = () => {
  let [toggle, setToggle] = useState(true);
  return (
    <div className='h-screen w-full bg-black text-white'>
        <h1>here we display everything this is display page</h1>
        {toggle ? <Login  setToggle={setToggle}/> : <Register setToggle={setToggle} />}
        
        
      
    </div>
  )
}

export default App
