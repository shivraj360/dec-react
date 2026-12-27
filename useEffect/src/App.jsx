import React, { useEffect, useState } from 'react'
import axios from "axios";

const App = () => {

  const [products, setProducts] = useState([]);

  const getData = async () => {
    let res = await axios.get("https://fakestoreapi.com/products");

    console.log(res);
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className='min-h-screen w-full bg-black text-white p-5'>

      <h1>Data Show Here</h1>

      

    </div>
  )
}

export default App;