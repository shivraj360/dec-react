import React from 'react'

const Record = () => {
  return (
    <div className='flex flex-col m-4 gap-4'>
      <h1 className='text-4xl'>Student Record</h1>
      <input className='bg-gray-600 p-2 m-4 rounded-xl' type="text" placeholder='search' />
      <div className=' flex flex-col gap-4'>
        <div className='border'>
            <h1>Rahul</h1>
            <h1>Rahul@gmail.com</h1>
            <h1>React</h1>
        </div>
        <div>
            <h1>Rahul</h1>
            <h1>Rahul@gmail.com</h1>
            <h1>React</h1>
        </div>
        <div>
            <h1>Rahul</h1>
            <h1>Rahul@gmail.com</h1>
            <h1>React</h1>
        </div>
      </div>
      
    </div>
  )
}

export default Record
