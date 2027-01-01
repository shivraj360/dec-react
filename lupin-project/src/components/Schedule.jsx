import React, { useState } from "react";
import Form from "./Form"; // apne Form component ka sahi path check kar lo
import { NavLink, useNavigate } from "react-router";

const Schedule = () => {
  let formNavigate = useNavigate();


  return (
    <div className="min-h-screen flex justify-center">
      <div className="m-5 border min-h-screen w-full max-w-4xl p-4 relative">
        <button
        onClick={()=>{formNavigate('/form')}}
          type="button"
          
          className="bg-orange-500 text-black font-medium px-3 py-2 rounded-xl m-2 cursor-pointer"
        >
          +Add
        </button>

        <h1 className="text-center text-3xl">Strict Schedule like an Army Soldier</h1>

        <div className="border mt-4 flex justify-between items-center">
          <h1 className="p-2">04:44 AM uth jao</h1>
          <div className="flex gap-2 p-2">
            <button type="button" className="cursor-pointer">📝</button>
            <button type="button" className="cursor-pointer">🥊</button>
          </div>
        </div>

       
      </div>
    </div>
  );
};

export default Schedule;