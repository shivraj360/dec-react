import { createContext, useState } from "react";

 export const MyStore = createContext();

export const ContextProvider = ({children}) => {
    
     let  [cartToggle, setCartToggle] = useState(false);
     let [cartData, setCartData] = useState([]);
   

    return <MyStore.Provider value={{cartData, setCartData, cartToggle, setCartToggle}}  >{children}</MyStore.Provider>;
};