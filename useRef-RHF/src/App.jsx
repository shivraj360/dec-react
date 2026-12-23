
import React from 'react'
import { useState } from 'react'
import { useRef } from 'react'

const Form = () => {
  console.log("data rendering")

  // let refName = useRef(null);
  // let refEmail = useRef(null);
  // let refPassword = useRef(null);
  // let refCPassword = useRef(null);

  let refForm = useRef({});
  let [formData, setFormData] = useState({});
  

  let handleSubmit = (e)=>{
    e.preventDefault();


    // console.log(refName.current.value);
    // console.log(refEmail.current.value);
    // console.log(refPassword.current.value);
    // console.log(refCPassword.current.value);

    console.log(refForm.current.name.value)
    console.log(refForm.current.email.value)
    console.log(refForm.current.password.value)

    let obj = {
      name: refForm.current.name.value,
      email: refForm.current.name.value,
      password: refForm.current.name.value
    }
    setFormData(obj);
    console.log(obj)
  }
  

  

  
  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-5">

      <div className="w-full max-w-md bg-gray-900 p-8 rounded-2xl border border-gray-800">

        <h1 className="text-3xl font-bold text-white text-center mb-2">
          Create Account - 
        </h1>

        <p className="text-gray-400 text-center mb-8">
          Create your account to get started
        </p>
        <button  className='text-white border bg-orange-600'>DABA DAL RE</button>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div className="grid grid-cols-2 gap-4">
            <input
            
            ref={(e) => {refForm.current.name= e}}
              type="text"
              placeholder="First Name"
              className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 outline-none"
            />

            <input
              // ref={refEmail}
              ref={(e) => {refForm.current.email= e}}
              type="text"
              placeholder="Last Name"
              className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 outline-none"
            />
          </div>

          <input
            // ref={refPassword}
            ref={(e) => {refForm.current.password= e}}
            type="email"
            placeholder="Email Address"
            className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 outline-none"
          />

          <input
          // ref={refCPassword}
            type="password"
            placeholder="Password"
            className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 outline-none"
          />

          <input
            type="password"
            placeholder="Confirm Password"
            className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 outline-none"
          />

          <div className="flex items-center gap-2 text-sm text-gray-400">
            <input type="checkbox" />
            <p>I agree to Terms & Conditions</p>
          </div>

          <button
            onClick={handleSubmit}
            type="button"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold p-3 rounded-lg"
          >
            Create Account
          </button>

        </form>

        <p className="text-gray-400 text-center text-sm mt-6">
          Already have an account?
          <span className="text-purple-400 ml-1 cursor-pointer">
            Sign In
          </span>
        </p>

      </div>
    </div>
  )
}

export default Form
