import React from 'react'

const Card = ({user}) => {
    console.log(user)
  return (
    <div className='h-60  m-2 w-46 border'>
      <img className='object-cover h-32 w-44 ' src={user.image} alt="" />
      <h1>Name : {user.name}</h1>
      <h1>Email : {user.email}</h1>
      <h1>Mobile : {user.mobile}</h1>

    </div>
  )
}

export default Card
