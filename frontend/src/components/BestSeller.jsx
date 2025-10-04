import React, { useContext,useEffect,useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';
import ProductItem from './ProductItem';
import axios from 'axios';

const BestSeller = () => {
    
    const [bestSeller,setBestSeller] = useState([]);
    const [products,setProducts ]= useState([])

    const getProducts = async() => {
      try {
        const {data} = await axios.get("http://localhost:5001/product/getAll")
        console.log(data)
        setProducts(data?.products)
        setBestSeller(data?.products.slice(0,20));
      } catch (error) {
        console.log(error)
      }
    }
    useEffect(()=>{
      getProducts()
    },[])

  return (
    <div className='my-10'>
        <div className='text-center text-3xl py-8'>
            <Title text1={'EN ÇOK'} text2={'SATANLAR'} />
        </div>

        <div className='grid grid-cols2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
          {
            bestSeller.map((item,index)=>(
               <ProductItem 
                key={index}
                id={item._id} 
                name={item.name} 
                image={item.image} 
                price={item.price}/>
            ) )
          }
        </div>
    </div>
  )
}

export default BestSeller
