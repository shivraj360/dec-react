import React from 'react'
import { useState } from 'react'

const Form = () => {
    let [formData, setFormData] = useState({});
    let handleChange = (e) => {setFormData({...formData, [e.target.name] : e.target.value})};
    console.log(formData)
    let handleSubmit = (e) => {e.preventDefault();}
  return (
    <div className=' h-96 w-full'>
        <h1 className='text-2xl text-orange-600'>ADD NEW STUDENT</h1>
      <form onSubmit={handleSubmit} className=' h-full w-full flex flex-col p-4 gap-4' >
        <label htmlFor="studentName">Student Name</label>
        <input
         className='bg-gray-600 p-2 rounded-xl'
         onChange={handleChange}
         name='fullName'
         type="text" 
         placeholder='Enter Your Name'
          />
        <label htmlFor="email">Email</label>
        <input
         onChange={handleChange}
         className='bg-gray-600 p-2 rounded-xl'
         name='email'
         type="text"
         placeholder=' Enter Email' 
         />
        <label htmlFor="course">Course</label>
        <select
         onSelect={handleChange} 
         className='bg-gray-600 p-2 rounded-xl' 
         name="course">
            <option value="BCA">BCA</option>
            <option value="MCA">MCA</option>
            <option value="BTECH">BTECH</option>
            <option value="MTECH">MTECH</option>
        </select>
        <button  className='bg-green-600  p-2 rounded-xl'>+Add Student</button>
      </form>
    </div>
  )
}

export default Form
