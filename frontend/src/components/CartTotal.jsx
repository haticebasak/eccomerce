import React, { useContext,useState,useEffect } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import { useAtom } from 'jotai';
import { sessionAtom } from '../store/jotai';
import axios from 'axios';

const CartTotal = () => {
    const { currency, delivery_fee, getCartAmount } = useContext(ShopContext);
    const [session,setSession]=useAtom(sessionAtom)
    const  [cartAmount, setCartAmount] = useState(0);
    const [delivery, setDelivery] = useState(delivery_fee);
    const [total, setTotal] = useState(0);
    const [cartItems, setCartItems] = useState([]);

    const getCartItems = async () => {
      try {
        console.log(session)
        const { data } = await axios.post(
          "http://localhost:5001/user/getbasket",
          {
            userid: session,
          }
        );
        console.log(data)
        setCartItems(data?.basket);
        let total = 0;
        data?.basket.forEach(element => {
            total += element.price * element.quantity;
        });
        setCartAmount(Number(total));
        setTotal(total + Number(delivery_fee))
      } catch (error) {
        console.log(error)
      }
    };
  
    useEffect(() => {
      getCartItems();
    }, []);
    // Sepet tutarının ve teslimat ücretinin sayı olduğundan emin olun

    

    return (
        <div className='w-full'>
            <div className='text-2xl'>
                <Title text1={'SEPET'} text2={'TOPLAM'} />
            </div>
            
            <div className='flex flex-col gap-2 mt-2 text-sm'>
                <div className='flex justify-between'>
                    <p>Ara Toplam</p>
                    <p> {cartAmount} {currency} </p>
                </div>
                <hr />
                <div className='flex justify-between'>
                    <p>Kargo Ücreti</p>
                    <p>{delivery} {currency} </p>
                </div>
                <hr />
                <div className='flex justify-between'> 
                    <b>Toplam</b>
                    <b>{total} {currency} </b>
                </div>
            </div>
        </div>
    );
};

export default CartTotal;
