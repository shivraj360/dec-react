import React from 'react'
import Nav from "./components/Nav"
import Form from './components/Form'
import Card from './components/Card'
import { useState } from 'react'

const App = () => {
  let [toggle, setToggle] = useState(false);
  let [users, setUsers ] = useState(["shiv",{name:"golu", profile:"rajput"}]);
  console.log("users here", users);
  // console.log("users >>>" ,users);
  return (
    <div className='h-screen w-full bg-black text-white'>
      <Nav setToggle ={ setToggle} />
      {/* {toggle ? () :( {users.map((elem)=> return {< Card />})})} */}
      {toggle ? ( <div><Form users = {users} setUsers = {setUsers} shiv={setToggle} /></div>) : (<div className='flex '>{users.map((elem)=> {return <Card user = {elem} />})} </div>)}
      
      
      
    </div>
  )
}

export default App
