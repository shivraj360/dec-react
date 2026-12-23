import React from 'react'

const ProductCard = ({item}) => {
    console.log(item)
  return (
    <div>
      <div className='flex gap-3 '>
      
      <div className='h-72 w-64 border-2'>
        
        <img src={item.image} alt="" />
        <div className='p-2'>
            <h1>{item.title}</h1>
            <h2>{item.price}</h2>
            <h2>Description</h2>
            
        </div>
        
      </div>
      
    </div>
    </div>
  )
}

export default ProductCard
