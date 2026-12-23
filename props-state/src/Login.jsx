
import React from 'react'

function Login() {
  return (
    <div className="min-h-screen w-full bg-amber-900 flex items-center justify-center">

      <div className="bg-white w-96 p-8 rounded-xl shadow-lg">

        <h1 className="text-3xl font-bold text-center mb-8">
          Login
        </h1>

        <form action="" className="flex flex-col gap-4">

          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="font-medium">
              UserName
            </label>
            <input
              id="name"
              type="text"
              placeholder="Enter your username"
              className="border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-amber-600"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="font-medium">
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              className="border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-amber-600"
            />
          </div>

          <button
            type="submit"
            className="bg-amber-900 text-white p-3 rounded-lg hover:bg-amber-800 transition mt-3"
          >
            Login
          </button>

        </form>

      </div>
    </div>
  )
}

export default Login

