import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from './Title'; 
import ProductItem from './ProductItem';
import axios from 'axios';

const LatestCollection = () => {
    
  const [latestProducts,setLatestProducts] = useState([]);
  const [products,setProducts ]= useState([])

  const getProducts = async() => {
    try {
      const {data} = await axios.get("http://localhost:5001/product/getAll")
      console.log(data)
      setProducts(data?.products)
      setLatestProducts(data?.products.slice(0,10));
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(()=>{
    getProducts()
  },[])

  return (
    <div className='my-10'>
      <div className='text-center py-8 text-3xl'>
        <Title text1={'SON'} text2={'KOLEKSİYONLAR'} />
      </div>
   
   {/* Rendering Products */}
   <div className='grid grig-cols-2 sm:grid-cols-3 md:grid-cols4 lg:grid-cols-5 gap-4 gap-y-6'>
           {
            latestProducts.map((item,index)=>(
              <ProductItem
               key={index} 
               id={item._id} 
               image={item.image} 
               name={item.name} 
               price={item.price}
               />
            ))
           }
      </div>
   
    </div>
  );
};

export default LatestCollection;
