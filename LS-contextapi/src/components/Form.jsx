import React from 'react'
import { useState } from 'react';
import {useForm} from "react-hook-form"

const Form = ({ setUsers, shiv, users}) => {
    let {register,
        handleSubmit,
        formState : {errors},
        reset
    } = useForm({
        mode : "onChange"
    });
 


    let formSubmit = (data) =>{
        console.log(data);
        console.log("updated value >>>>", users)
        setUsers((prev) => [...prev, data]);
        
       
        
        localStorage.setItem("userData", JSON.stringify(users));
        
        // shiv(prev => !prev)
        reset();
        shiv(prev => !prev);
  
    }

    // let just = useForm()
    // console.log(just);

  return (
    <div className='flex flex-col justify-item-center items-center m-12'>
      <h1 className='text-2xl'>Create User</h1>
      <form onSubmit={handleSubmit(formSubmit)} className=' w-96 border mt-4 flex flex-col p-6 gap-2 rounded-xl' action="">
        <input {...register("name", {required : "nsme is requires"})} className='border p-2 rounded-md' type="text" />
        {errors.name && <p className='text-red-500'>{errors.name.message}</p>}

        <input {...register("email",
             {required : "email bhi chaiye",
              pattern : {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Please enter a valid email address"
              }
             }
             )}
            className='border p-2 rounded-md' type="email" />
         {errors.email && <p className='text-red-500'> {errors.email.message}</p>}

    <input {...register("mobile", 
        {required : "enter valid mobile",
         minLength : {
            value : 10,
            message : "please enter 10 digit no."},
         maxLength  : {
            value : 10,
            message : "only 10 digits required"
         }
        }
        
        )}
         className='border p-2 rounded-md' type="tel" />
         {errors.mobile && <p className='text-red-500'>   {errors.mobile.message}</p> }

        <input {...register("image" , 
        {required : " * enter image url",
         pattern: {
            value: /^https?:\/\/.+\..+/,
            message: "Please enter a valid URL"
            }
        },

        )} 
        className='border p-2 rounded-md' type="text" />
        {errors.image && <p className='text-red-500'> {errors.image.message}</p>}

        <button type='submit'  className='bg-blue-800 p-2 rounded-xl rounded-md'>Add User</button>
        
      </form>
    </div>
  )
}

export default Form
