
import React, { useContext, useState }  from 'react'
import { MyShop } from '../context/MyShop'




const FoodMenu = () => {
    let {setToggle, products, setProducts} = useContext(MyShop);
    let [search, setSearch] = useState("");
    console.log(search);
    let handleDelete = (id) => {
  setProducts((prev) => prev.filter((item) => item.id !== id));
}
    
  return (
    <div className="min-h-screen bg-gray-950 text-white p-8">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Food Menu</h1>
          <p className="text-gray-400 mt-2">
            Manage all your restaurant food items.
          </p>
        </div>

        <button 
            onClick={()=>setToggle(true)}
            className="bg-orange-500 px-5 py-3 rounded-lg font-semibold hover:bg-orange-600">
          + Add New Food
        </button>
      </div>

      {/* Search & Filter */}
      <div className="flex gap-4 mb-8">
        <input
          onChange={(e)=>{
            setSearch(e.target.value);
          }}
          value={search}
          type="text"
          placeholder="Search food..."
          className="flex-1 bg-gray-900 border border-gray-800 rounded-lg px-4 py-3 outline-none"
        />

        <select className="bg-gray-900 border border-gray-800 rounded-lg px-5 outline-none">
          <option>All Categories</option>
          <option>Pizza</option>
          <option>Burger</option>
          <option>Indian</option>
          <option>Snacks</option>
        </select>
      </div>

      {/* Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {products.map((item) => (
          <div
            key={item.id}
            className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden hover:border-orange-500 transition"
          >

            <img
              src={item.foodImage}
              alt={item.foodName}
              className="w-full h-48 object-cover"
            />

            <div className="p-5">

              <div className="flex justify-between items-center mb-3">
                <span className="text-xs text-orange-400 bg-orange-500/10 px-3 py-1 rounded-full">
                  {item.foodCategory}
                </span>

                <span className={`text-xs ${item.type === "Veg" ? "text-green-400" : "text-red-400"}`}>
                  ● {item.foodType}
                </span>
              </div>

              <h2 className="text-xl font-bold mb-2">
                {item.foodName}
              </h2>

              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-orange-500">
                  ₹{item.foodPrice}
                </h3>

                <span className={`text-xs px-2 py-1 rounded-full ${
                  item.status === "Available"
                    ? "bg-green-500/10 text-green-400"
                    : "bg-red-500/10 text-red-400"
                }`}>
                  {item.foodStatus}
                </span>
              </div>

              {/* Actions */}
              <div className="flex gap-3 mt-5">
                <button className="flex-1 bg-blue-500/10 text-blue-400 py-2 rounded-lg hover:bg-blue-500/20">
                  Edit
                </button>

                <button 
                  onClick={() => {handleDelete(item.id)} }
                 className="flex-1 bg-red-500/10 text-red-400 py-2 rounded-lg hover:bg-red-500/20">
                  Delete
                </button>
              </div>

            </div>
          </div>
        ))}

      </div>
    </div>
  )
}

export default FoodMenu
