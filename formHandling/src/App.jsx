import React, { useState } from 'react'


const App = () => {
  const [naam, setNaam] = useState("golu");
  console.log("data rendering")
  const [count, setCount] = useState(10);
  useState
  return (
    <div className='h-screen w-full bg-black text-white'>
      <h1> hlos osto aaj hai 15 dec</h1>
      <h1>mera naam {naam}</h1>
      <h1>mera count  {count}</h1>
      <button className='border-2 bg-orange-400' onClick={() => {setCount(count +1)}}>click for increment</button>
      <button onClick={() =>{
        setNaam("shiv")
      }}>click me</button>
    </div>
  )
}

export default App
