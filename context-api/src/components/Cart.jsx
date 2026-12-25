import React, { useContext } from 'react'
import { MyStore } from '../context/MyContext'

const Cart = () => {
  let {cartData} =  useContext(MyStore);

  
  return (
    <div className='min-h-screen bg-gray-900 p-6 text-black'>

      <div className='max-w-5xl mx-auto'>

        {/* Heading */}
        <h1 className='text-3xl font-bold mb-8'>
          My Shopping Cart
        </h1>

        <div className='grid grid-cols-3 gap-6'>

          {/* Cart Products */}
          {cartData.map(elem =>{
            return <div className='col-span-2 bg-gray-800 rounded-xl p-5 shadow-sm'>

            <h2 className='text-xl font-semibold mb-6'>
              Cart Items
            </h2>

            <div className='flex flex-col gap-5'>

              {/* Product Item UI */}
              <div className='flex items-center justify-between border-b pb-5'>

                <div className='flex items-center gap-4'>
                  <div className='h-20 w-40 bg-white-800 rounded-lg'>
                    <img src={elem.image} alt="" />
                  </div>

                  <div>
                    <h2 className='font-semibold text-lg'>{elem.title}</h2>
                    <p className='text-gray-500 text-sm'>{elem.description}</p>
                    <p className='text-orange-500 font-semibold mt-2'>{elem.price}</p>
                  </div>
                </div>

                <div className='flex items-center gap-3'>
                  <button className='border px-3 py-1 rounded'>-</button>
                  <span>1</span>
                  <button className='border px-3 py-1 rounded'>+</button>
                </div>

                <button className='text-red-500 font-medium'>
                  Remove
                </button>

              </div>

            </div>

          </div>
          })}

          {/* Order Summary */}
          <div className='bg-gray-800 rounded-xl p-5 shadow-sm h-fit'>

            <h2 className='text-xl font-semibold mb-6'>
              Order Summary
            </h2>

            <div className='flex justify-between mb-4 text-gray-600'>
              <span>Subtotal</span>
              <span>₹999</span>
            </div>

            <div className='flex justify-between mb-4 text-gray-600'>
              <span>Delivery</span>
              <span>₹50</span>
            </div>

            <div className='flex justify-between border-t pt-4 font-bold text-lg'>
              <span>Total</span>
              <span>₹1049</span>
            </div>

            <button className='w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg mt-6 font-semibold'>
              Proceed to Checkout
            </button>

            <button className='w-full border border-gray-300 py-3 rounded-lg mt-3'>
              Continue Shopping
            </button>

          </div>

        </div>

      </div>
    </div>
  )
}

export default Cart