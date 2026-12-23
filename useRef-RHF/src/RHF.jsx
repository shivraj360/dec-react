import React from 'react'
import {useForm} from 'react-hook-form'

const RHF = () => {
    let {register,handleSubmit} = useForm();
  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-5">

      <div className="w-full max-w-md bg-gray-900 border border-gray-700 rounded-2xl p-6">

        <h2 className="text-2xl font-bold text-white mb-2">
          Create New Record
        </h2>

        <p className="text-gray-400 text-sm mb-6">
          Fill the details below to add a new record.
        </p>

        <form className="flex flex-col gap-4">

          <div>
            <label className="text-gray-300 text-sm">Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full mt-2 p-3 rounded-lg bg-gray-800 border border-gray-700 text-white outline-none"
            />
          </div>

          <div>
            <label className="text-gray-300 text-sm">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full mt-2 p-3 rounded-lg bg-gray-800 border border-gray-700 text-white outline-none"
            />
          </div>

          <div>
            <label className="text-gray-300 text-sm">Phone Number</label>
            <input
              type="tel"
              placeholder="Enter phone number"
              className="w-full mt-2 p-3 rounded-lg bg-gray-800 border border-gray-700 text-white outline-none"
            />
          </div>

          <div>
            <label className="text-gray-300 text-sm">Category</label>
            <select className="w-full mt-2 p-3 rounded-lg bg-gray-800 border border-gray-700 text-gray-300 outline-none">
              <option>Select Category</option>
              <option>Personal</option>
              <option>Business</option>
              <option>Other</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold p-3 rounded-lg mt-2"
          >
            Add Record
          </button>

        </form>

      </div>
    </div>
  )
}

export default RHF