
import { createContext, useState } from "react";

export const MyShop = createContext();

export const ContextProvider = ({ children }) => {
   

    let [products, setProducts] = useState([
      {
        id: 1,
        foodName: "Cheese Burger",
        foodCategory: "Burger",
        foodPrice: 149,
        foodType: "Veg",
        foodStatus: "Available",
        foodImage: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
      },
      {
        id: 2,
        foodName: "Margherita Pizza",
        foodCategory: "Pizza",
        foodPrice: 249,
        foodType: "Veg",
        foodStatus: "Available",
        foodImage: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=500"
      },
      {
        id: 3,
        foodName: "Chicken Biryani",
        foodCategory: "Indian",
        foodPrice: 199,
        foodType: "Non-Veg",
        foodStatus: "Unavailable",
        foodImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRw77ZwFCi-RGzMR-snWgZJeyqyuSGLQm1A6Hj612ZdZg&s=10"
      },
      {
        id: 4,
        foodName: "French Fries",
        foodCategory: "Snacks",
        foodPrice: 99,
        foodType: "Veg",
        foodStatus: "Available",
        foodImage: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500"
      }
    ])

    let [count, setCount] = useState(0);
    let [toggle, setToggle] = useState(false);

    return (
        <MyShop.Provider value={{ count, setCount, toggle, setToggle, products, setProducts }}>
            {children}
        </MyShop.Provider>
    );
};
