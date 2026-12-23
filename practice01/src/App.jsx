import React from 'react'
import Nav from './Components/Nav'
import Card from './Components/Card'
import Form from './Components/Form'
import Record from './Components/Record'

const App = () => {
  return (
    <div className='h-full w-full bg-black text-white'>
      <Nav />
      <Card />
      <Form />
      <Record />
    </div>
  )
}

export default App