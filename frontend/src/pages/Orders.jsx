import React, { useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { useContext } from 'react'
import Title from '../components/Title'
import { sessionAtom } from '../store/jotai'
import { useAtom } from 'jotai'
import axios from 'axios'

const Orders = () => {

  const {products, currency} = useContext(ShopContext)
  const [orders,setOrders]=useState([])
  const [session,setSession]=useAtom(sessionAtom)
  const getOrders = async () => {
    try {
      const {data}= await axios.post("http://localhost:5001/user/getorders",{
        userid:session
      })
      console.log(data.orders)
      setOrders(data?.orders)
    } catch (error) {
      console.log("hata")
    }
  }
  useEffect(()=>{
    getOrders()
  },[])
  return (
    <div className='border-t pt-16'>
      <div className='text-2xl'>
        <Title text1={'TÜM'} text2={'SİPARİŞLERİM'}/>
    </div>

     <div>
         {
           orders.map((item,index)=> (
            <div key={index} className='py-4 border-t border-b text-gray-700 flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
               <div className='flex items-start gap-6 text-sm'>
                    <img className='w-16 sm:w-20' src={item.image[0]} alt="" />
                    <div>
                      <p className='sm:text-base font-medium'>{item.name}</p>
                       <div className='flex items-center gap-3 mt-2 text-base text-gray-700'>
                        <p className='text-lg'>{item.price} {currency}</p>
                        <p>Miktar: {item?.quantity} </p>
                        <p>Beden: {item.sizes[0]} </p>
                       </div>
                       <p className='mt-2'>Tarih: <span className='text-gray-400'>{ new Date(item.orderTime).toLocaleDateString('tr-TR',  { day: 'numeric', month: 'long', year: 'numeric' })}</span></p>
                   </div>
                </div>
                <div className='md:w-1/2 flex justify-between'>
                    <div className='flex items-center gap-2'>
                      <p className='min-w-2 h-2 rounded-full bg-green-500'></p>
                      <p className='text-sm md:text-base '>Gönderilmeye hazır</p>
                    </div>
                    <button className='border px-4 py-2 text-sm font-medium rounded-sm'>Takip Sırası</button>
                </div>
            </div>

           ))  
           } 
    
       </div>
    </div>

  )
}

export default Orders
