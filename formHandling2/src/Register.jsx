import React, { useState } from 'react'

const Register = ({setToggle}) => {
  let [formData, setFormData] = useState({});
  let handleChange = (e)=>{setFormData({...formData, [e.target.name] : e.target.value})};
 
  let handleSubmit = (e) => {e.preventDefault();
    console.log(formData);
    setFormData({
      name : "",
      email : "",
      password : ""
    })
  }
  return (
    <div>
        
<div className="min-h-screen w-full bg-slate-950 flex items-center justify-center p-4">

  <div className="w-full max-w-md bg-white rounded-2xl p-8 shadow-2xl">

    <h1 className="text-3xl font-bold text-gray-900 text-center mb-2">
      Create Account
    </h1>

    <p className="text-gray-500 text-center mb-8">
      Sign up to get started
    </p>

    <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-black">

      <div className="flex flex-col gap-2">
        <label htmlFor="fullname" className="text-sm font-semibold text-gray-700">
          Full Name
        </label>
        <input
        value={formData.name}
        onChange={handleChange}
          type="text"
          id="fullname"
          name="fullname"
          placeholder="Enter your full name"
          className="w-full p-3 rounded-lg border border-gray-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-sm font-semibold text-gray-700">
          Email Address
        </label>
        <input
        value={formData.email}
        onChange={handleChange}
          type="email"
          id="email"
          name="email"
          placeholder="Enter your email"
          className="w-full p-3 rounded-lg border border-gray-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="password" className="text-sm font-semibold text-gray-700">
          Password
        </label>
        <input
        required
        value={formData.password}
        onChange={handleChange}
          type="password"
          id="password"
          name="password"
          placeholder="Create password"
          className="w-full p-3 rounded-lg border border-gray-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="confirmPassword" className="text-sm font-semibold text-gray-700">
          Confirm Password
        </label>
        <input
        onChange={handleChange}
          type="password"
          id="confirmPassword"
          name="confirmPassword"
          placeholder="Confirm your password"
          className="w-full p-3 rounded-lg border border-gray-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <label className="flex items-center gap-2 text-sm text-gray-600">
        <input type="checkbox" />
        I agree to the Terms & Conditions
      </label>

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200"
      >
        Create Account
      </button>

    </form>

    <p className="text-center text-gray-500 text-sm mt-7">
      Already have an account?
      <a href="#" className="text-blue-600 font-semibold ml-1" onClick={() => {setToggle(prev => !prev)}}>
        Login
      </a>
    </p>

  </div>
</div>

    </div>
  )
}

export default Register