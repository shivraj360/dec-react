import React from 'react'
import { useState } from 'react'
import {useForm} from 'react-hook-form'



const Form = () => {
  let {register} = useForm();
  console.log(register)
  return (
    <div className='min-h-screen flex justify-center '>
      <div className= 'm-5 flex flex-col gap-4 border  h-90 w-200'>
        <h1 className='text-center text-3xl'>Write here.. </h1>
        <textarea 
        {...register("formEntery")}
       
         className='border pt-1 m-2' name="" placeholder='write Here' id=""></textarea>
        <button
        onClick={() => {console.log("new entry")}}
         className='bg-orange-500 p-2 rounded-xl m-4 w-72'>+Add</button>
      </div>
    </div>
  )
}

export default Form
