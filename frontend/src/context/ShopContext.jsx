import React, { createContext,useEffect,useState } from 'react';
import { products} from '../assets/assets'; 
import {toast} from "react-toastify";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAtom } from 'jotai';
import { basketCountAtom } from '../store/jotai';

export const ShopContext = createContext();

const ShopContextProvider = ({ children }) => {
  
  const [search,setSearch]= useState('')
  const [showSearch,setShowSearch]= useState(false)
  const [cartItems,setCartItems] = useState({});
  const [basketCount,setBasketCount]=useAtom(basketCountAtom)//useatom,Global veya paylaşılan durum yönetimi için kullanılır
  const navigate = useNavigate();

  const addToCart = async (itemId,size,session) => {
    if (!size) {
        toast.error('Ürün Bedenini Seçin');
        return;
    }
    const {data}=await axios.post("http://localhost:5001/user/addbasket",{
      size,
      userid:session,//kullanıcının oturum kimliği(session)
      itemId//sepete eklenen ürünün kimliği
    })
    setBasketCount(data?.basket.length)// Sunucudan öğelerinin güncellenmesi
  }
     
    const getCartCount = () => {
      let totalCount = 0;
      for(const items in cartItems){
        for(const item in cartItems[items]){
           try {
               if (cartItems[items][item] > 0) {
                   totalCount += cartItems[items][item];
               }
           } catch (error) {
            
           }
        }
      }
      return totalCount;
    }

    const updateQuantity = async (itemId,size,quantity) => { //Sepetteki belirli bir ürünün miktarını güncelleme
      
      let cartData = structuredClone(cartItems);

      cartData[itemId][size] = quantity;

      setCartItems(cartData);
    }
    
    const getCartAmount = () => { //sepetin toplam tutarını hesaplama
        let totalAmount= 0;
        for(const items in cartItems){
          let itemİnfo = products.find((product)=> product._id === items);
          for(const item in cartItems[items]){
             try {
                if (cartItems[items][item] >0 ) {
                   totalAmount += itemİnfo.price * cartItems[items][item]
                }
             } catch (error) {
              
             }
          }
        }
        return totalAmount;
    }


  const value = {  //value nesnesi, ShopContext.Provider bileşeni aracılığıyla ShopContext bağlamına sağlanır
    products, 
    currency: 'TL',
    delivery_fee: '10',
    search , setSearch,showSearch,setShowSearch,
    cartItems,addToCart,
    getCartCount,updateQuantity,
    getCartAmount,navigate
  };
  

  return (
    <ShopContext.Provider value={value}>
      {children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
