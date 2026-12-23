import React, { useState } from 'react'

const Login = ({setToggle}) => {
    let [formData, setFormData] = useState({});
    console.log(formData)
  return (
    <div>
        
<div className="min-h-screen w-full bg-slate-950 flex items-center justify-center p-4">

  <div className="w-full max-w-sm bg-white rounded-2xl p-8 shadow-2xl">

    <h1 className="text-3xl font-bold text-gray-900 text-center mb-2">
      Welcome Back
    </h1>

    <p className="text-gray-500 text-center mb-8">
      Login to your account
    </p>

    <form className="flex flex-col gap-5 text-black">

      <div className="flex flex-col gap-2">
        <label htmlFor="username" className="text-sm font-semibold text-gray-700">
          Username
        </label>

        <input
          onChange={(e) => {setFormData({...formData, userName:e.target.value})}}
          type="text"
          id="username"
          name="username"
          placeholder="Enter username"
          className="w-full p-3 text-black rounded-lg border border-gray-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="password" className="text-sm font-semibold text-gray-700">
          Password
        </label>

        <input
        onChange={(e) => {console.log(e.target.value)}}
          type="password"
          id="password"
          name="password"
          placeholder="Enter password"
          className="w-full p-3 rounded-lg border border-gray-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <div className="flex justify-between items-center text-sm">
        <label className="flex items-center gap-2 text-gray-600">
          <input type="checkbox" />
          Remember me
        </label>

        <a href="#" className="text-blue-600 hover:underline">
          Forgot password?
        </a>
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200"
      >
        Login
      </button>

    </form>

    <p className="text-center text-gray-500 text-sm mt-7">
      Don't have an account?
      <a href="#" className="text-blue-600 font-semibold ml-1" onClick={() => setToggle(prev => !prev)}>
        Sign up
      </a>
    </p>

  </div>
</div>

        
    </div>
  )
}

export default Login