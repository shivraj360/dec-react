
import React, { useContext } from 'react'
import { useForm } from "react-hook-form";
import { MyShop } from '../context/MyShop';

const AddFood = () => {
  let {setToggle, products, setProducts} = useContext(MyShop);
   let {register,
          handleSubmit,
          formState : {errors},
          reset
      } = useForm({
          mode : "onChange"
      });

  const onSubmit = (data) => {
  console.log(data);
  setProducts([...products, data])
  // setProducts((prev) => [...prev, data])
  
  // reset();
  setToggle(false);
}

  return (
    <div className="min-h-screen bg-gray-950 text-white p-8">
      <div className="max-w-3xl mx-auto">

        <h1 className="text-3xl font-bold mb-2">Add New Food</h1>
        <p className="text-gray-400 mb-8">
          Add a new delicious item to your restaurant menu.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="bg-gray-900 border border-gray-800 rounded-2xl p-8 space-y-6">

          {/* Food Name */}
          <div>
            <label className="block mb-2 text-sm font-medium">
              Food Name
            </label>
            <input
              {...register("foodName",{ required: "enter here food name", minLength: {value : 4, message : "enter right name"},
              maxLength: {value : 15, message : "enter short name"} })}
              type="text"
              placeholder="Enter food name"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 outline-none focus:border-orange-500"
            />
            {errors.foodName && <p className='text-red-500'>{errors.foodName.message}</p>}
            
            
          </div>

          {/* Category & Price */}
          <div className="grid grid-cols-2 gap-5">
            <div>
              <label className="block mb-2 text-sm font-medium">
                Category
              </label>
              <select
                 {...register("foodCategory", {required : "choose category"})}
                placeholder="select category"
                 className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 outline-none">
                <option></option>
                <option>Pizza</option>
                <option>Burger</option>
                <option>Indian</option>
                <option>Chinese</option>
                <option>Dessert</option>
               
              </select>
              {errors.foodCategory && <p className='text-red-500'>{errors.foodCategory.message}</p>}
               
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium">
                Price (₹)
              </label>
              <input
                {...register("foodPrice",{required : "please enter price",})}
                 
                
                type="number"
                placeholder="Enter price"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 outline-none"
              />
              {errors.foodPrice && <p className='text-red-500'>{errors.foodPrice.message}</p>}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block mb-2 text-sm font-medium">
              Description
            </label>
            <textarea
              {...register("foodDescription")}
              rows="4"
              placeholder="Describe your food..."
              className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 outline-none resize-none"
            />
            <p className='text-green-500'>enter real about it "optional"</p>
          </div>

          {/* Image */}
          <div>
            <label className="block mb-2 text-sm font-medium">
              Food Image
            </label>
            <input
            {...register("foodImage", {required : "enter image url"})}
              type="text"
              accept="image/*"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-gray-400"
            />
            <p className='text-red-500'>please give image url</p>
          </div>

          {/* Food Type */}
          <div>
            <label className="block mb-3 text-sm font-medium">
              Food Type
            </label>

            <div className="flex gap-6">
              <label className="flex items-center gap-2">
                <input {...register("foodType")} type="radio" name="foodType" value="veg" />
                <span className="text-green-400">Veg</span>
              </label>

              <label className="flex items-center gap-2">
                <input {...register("foodType")} type="radio" name="foodType" value="nonveg" />
                <span className="text-red-400">Non-Veg</span>
              </label>
            </div>
          </div>

          {/* Availability */}
          <div className="flex items-center gap-3">
            <input type="checkbox" id="available" defaultChecked />
            <label htmlFor="available" className="text-sm">
              Available for ordering
            </label>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-4 pt-4 border-t border-gray-800">
            <button
              type="reset"
              className="px-6 py-3 rounded-lg bg-gray-800 hover:bg-gray-700"
            >
              Reset
            </button>

            <button
              type="submit"
              className="px-6 py-3 rounded-lg bg-orange-500 hover:bg-orange-600 font-semibold"
            >
              + Add Food
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}

export default AddFood
