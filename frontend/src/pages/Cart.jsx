import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import CartTotal from "../components/CartTotal";
import axios from "axios";
import { sessionAtom } from "../store/jotai";
import { useAtom } from "jotai";

const Cart = () => {
  const [session, setSession] = useAtom(sessionAtom);
  const { products, currency, updateQuantity, navigate, getBasket } =
    useContext(ShopContext);

  const [cartData, setCartData] = useState([]);
  const [cartItems, setCartItems] = useState([]);

  const getCartItems = async () => {
    try {
      const { data } = await axios.post(
        "http://localhost:5001/user/getbasket",
        {
          userid: session,
        }
      );
      setCartItems(data?.basket);
    } catch (error) {}
  };

  useEffect(() => {
    getCartItems();
  }, []);

  const handleRemoveItem = async (itemid,itemsize) => {
    try {
      const { data } = await axios.post(
        "http://localhost:5001/user/removebasket",
        {
          userid: session,
          itemid: itemid,
          size:itemsize
        }
      );
      setCartItems(data?.basket);
    } catch (error) {}
  };

  return (
    <div className="border-t pt-14">
      <div className="text-2xl mb-3">
        <Title text1={"SİZİN"} text2={"SEPETİNİZ"} />
      </div>

      
      <div className="flex flex-col lg:flex-row gap-8">

        <div className="flex-1">
          {cartItems.map((item, index) => {
            return (
              <div
                key={index}
                className="py-4 border-t border-b text-gray-700 grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-2"
              >
                <div className="flex items-start gap-6">
                  <img className="w-16 sm:w-20" src={item.image[0]} alt="" />
                  <div>
                    <p className="text-xs sm:text-1g font-medium">
                      {item.name}
                    </p>
                    <div className="flex items-center gap-5 mt-2">
                      <p className="text-sm">
                        {item.price} {currency}
                      </p>
                      <p className="text-sm px-2 sm:px-3 sm:py-1 border bg-slate-50">
                        {item.sizes[0]}
                      </p>
                    </div>
                  </div>
                </div>
                <input
                  disabled
                  onChange={(e) =>
                    e.target.value === "" || e.target.value === "0"
                      ? null
                      : updateQuantity(
                          item._id,
                          item.size,
                          Number(e.target.value)
                        )
                  }
                  className="text-sm border max-w-10 sm:max-w-20 px-1 sm:px-2 py-1 pl-2"
                  type="number"
                  min={1}
                  defaultValue={item.quantity}
                />
                <img
                  onClick={() => handleRemoveItem(item._id,item.sizes[0])}
                  className="w-4 mr-4 sm:w-5 cursor-pointer"
                  src={assets.bin_icon}
                  alt=""
                />
              </div>
            );
          })}
        </div>
        
        <div className="w-full lg:w-[450px]">
          <CartTotal />
          <div className="w-full text-end">
            <button
              onClick={() => navigate("place-order")}
              className="bg-black text-white text-sm my-8 px-8 py-3"
            >
              ÖDEME İŞLEMİNE GEÇİN
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
