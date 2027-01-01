
import { createContext, useState } from "react";

export const MyShop = createContext();

export const ContextProvider = ({ children }) => {
   

    let [products, setProducts] = useState( [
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
    foodName: "Crispy Chicken Burger",
    foodCategory: "Burger",
    foodPrice: 199,
    foodType: "Non-Veg",
    foodStatus: "Available",
    foodImage: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500"
  },
  {
    id: 3,
    foodName: "Paneer Tikka Burger",
    foodCategory: "Burger",
    foodPrice: 179,
    foodType: "Veg",
    foodStatus: "Available",
    foodImage: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500"
  },
  {
    id: 4,
    foodName: "Margherita Pizza",
    foodCategory: "Pizza",
    foodPrice: 249,
    foodType: "Veg",
    foodStatus: "Available",
    foodImage: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500"
  },
  {
    id: 5,
    foodName: "Pepperoni Pizza",
    foodCategory: "Pizza",
    foodPrice: 349,
    foodType: "Non-Veg",
    foodStatus: "Available",
    foodImage: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500"
  },
  {
    id: 6,
    foodName: "Farmhouse Veg Pizza",
    foodCategory: "Pizza",
    foodPrice: 299,
    foodType: "Veg",
    foodStatus: "Out of Stock",
    foodImage: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
  },
  {
    id: 7,
    foodName: "White Sauce Pasta",
    foodCategory: "Pasta",
    foodPrice: 219,
    foodType: "Veg",
    foodStatus: "Available",
    foodImage: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500"
  },
  {
    id: 8,
    foodName: "Chicken Arrabbiata Pasta",
    foodCategory: "Pasta",
    foodPrice: 269,
    foodType: "Non-Veg",
    foodStatus: "Available",
    foodImage: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=500"
  },
  {
    id: 9,
    foodName: "Classic French Fries",
    foodCategory: "Sides",
    foodPrice: 99,
    foodType: "Veg",
    foodStatus: "Available",
    foodImage: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500"
  },
  {
    id: 10,
    foodName: "Peri Peri Fries",
    foodCategory: "Sides",
    foodPrice: 129,
    foodType: "Veg",
    foodStatus: "Available",
    foodImage: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=500"
  },
  {
    id: 11,
    foodName: "Garlic Breadsticks",
    foodCategory: "Sides",
    foodPrice: 139,
    foodType: "Veg",
    foodStatus: "Available",
    foodImage: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=500"
  },
  {
    id: 12,
    foodName: "Chicken Wings (6 pcs)",
    foodCategory: "Starters",
    foodPrice: 249,
    foodType: "Non-Veg",
    foodStatus: "Available",
    foodImage: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=500"
  },
  {
    id: 13,
    foodName: "Paneer Butter Masala Bowl",
    foodCategory: "Bowls",
    foodPrice: 229,
    foodType: "Veg",
    foodStatus: "Available",
    foodImage: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500"
  },
  {
    id: 14,
    foodName: "Butter Chicken Rice Bowl",
    foodCategory: "Bowls",
    foodPrice: 279,
    foodType: "Non-Veg",
    foodStatus: "Available",
    foodImage: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=500"
  },
  {
    id: 15,
    foodName: "Grilled Chicken Wrap",
    foodCategory: "Wraps",
    foodPrice: 189,
    foodType: "Non-Veg",
    foodStatus: "Available",
    foodImage: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500"
  },
  {
    id: 16,
    foodName: "Falafel Hummus Wrap",
    foodCategory: "Wraps",
    foodPrice: 169,
    foodType: "Veg",
    foodStatus: "Out of Stock",
    foodImage: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=500"
  },
  {
    id: 17,
    foodName: "Caesar Salad",
    foodCategory: "Salad",
    foodPrice: 179,
    foodType: "Veg",
    foodStatus: "Available",
    foodImage: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=500"
  },
  {
    id: 18,
    foodName: "Chocolate Lava Cake",
    foodCategory: "Dessert",
    foodPrice: 129,
    foodType: "Veg",
    foodStatus: "Available",
    foodImage: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500"
  },
  {
    id: 19,
    foodName: "Oreo Thick Shake",
    foodCategory: "Beverages",
    foodPrice: 159,
    foodType: "Veg",
    foodStatus: "Available",
    foodImage: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500"
  },
  {
    id: 20,
    foodName: "Cold Coffee",
    foodCategory: "Beverages",
    foodPrice: 119,
    foodType: "Veg",
    foodStatus: "Available",
    foodImage: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500"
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
