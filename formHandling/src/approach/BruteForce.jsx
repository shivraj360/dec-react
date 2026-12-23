import React from 'react'
import { useState } from 'react'

const BruteForce = () => {
    let [name, SetName] = useState("")
    let [email, SetEmail] = useState("")
    let [password, SetPassword] = useState("")
    console.log(name,email, password)
    
  return (
    <div className='h-screen w-full bg-black text-white'>
      <h1>this is web page</h1>
      <div className='flex flex-col gap-4'>
        <input onChange={(e)=> {SetName(e.target.value)}} type="text" className='border-2' />
        <input onChange={(e)=> {SetEmail(e.target.value)}} type="text" className='border-2' />
        <input onChange={(e)=> {SetPassword(e.target.value)}} type="text" className='border-2' />
        
        <button>Submit</button>
        <h1>thsi is Name {name} </h1>
        <h1>thsi is Email {email} </h1>
        <h1>thsi is Password {password} </h1>

      </div>
      
    </div>
  )
}

export default BruteForce
