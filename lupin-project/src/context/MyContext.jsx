import { createContext, useState } from "react";

 export const MyShop = createContext();

 export const ContextProvider = ({children}) => {
   let [toggle, setToggle] = useState(false);
    return (
    <MyShop.Provider value={{toggle, setToggle}}> {children} </MyShop.Provider>)
    
 }


