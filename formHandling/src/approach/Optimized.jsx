import React from 'react'
import { useState } from 'react'

const Optimized = () => {
    let [formData, setFormData] = useState({name:"shiv", email:"shiv@gamil.com", password:"password"});
        console.log(formData);
    
    let handleChange = (e) =>{setFormData({...formData, [e.target.name]:e.target.value})};
  return (
    <div>
        <h1>this is better approach for removing repeated use state</h1>
    <div className="min-h-screen w-full bg-slate-950 flex items-center justify-center p-4">

      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8">

        <h1 className="text-3xl font-bold text-white mb-2">
          Create Account
        </h1>

        <p className="text-slate-400 mb-8">
          Enter your details to get started.
        </p>

        <div className="flex flex-col gap-5">

          <div>
            <label className="block text-sm text-slate-300 mb-2">
              Full Name
            </label>
            <input
                name='name'
              onChange={handleChange}
              type="text"
              placeholder="Enter your name"
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-2">
              Email Address
            </label>
            <input
            name='email'
                onChange={handleChange}
              type="email"
              placeholder="Enter your email"
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-2">
              Password
            </label>
            <input
            name='password'
            onChange={handleChange}
              type="password"
              placeholder="Create password"
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-2">
              Confirm Password
            </label>
            <input
              type="password"
              placeholder="Confirm password"
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white outline-none focus:border-blue-500"
            />
          </div>

          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold p-3 rounded-lg transition">
            Create Account
          </button>

        </div>

        <p className="text-center text-slate-400 text-sm mt-6">
          Already have an account?
          <a href="#" className="text-blue-400 ml-1">
            Login
          </a>
        </p>
        <div className='text-white'>
            <h1> full name ---- {formData.name}</h1>
            <h1> email----{formData.email}</h1>
            <h1> password-----  {formData.password}</h1>
        </div>

      </div>
    </div>
    </div>
  )
}

export default Optimized
