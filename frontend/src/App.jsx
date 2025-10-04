import React from "react";
import "./index.css";
import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Collection from "./pages/Collection";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import PlaceOrder from "./pages/PlaceOrder";
import Orders from "./pages/Orders";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SearchBar from "./components/SearchBar";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { sessionAtom } from "./store/jotai";
import { useAtom } from "jotai";

const App = () => {
  return (
    <div className="px-4 sm:px-[5vw] md:px-[7vw] 1g:px-[9vw]">
      <ToastContainer />
      <Navbar />
      <SearchBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/product/:productId" element={<Product />} />
        <Route
          path="/cart"
          element={
            <SessionAccess>
              <Cart />
            </SessionAccess>
          }
        />
        <Route
          path="/login"
          element={
            <NonSessionAccess>
              <Login />
            </NonSessionAccess>
          }
        />
        <Route
          path="/place-order"
          element={
            <SessionAccess>
              <PlaceOrder />
            </SessionAccess>
          }
        />
        <Route
          path="/orders"
          element={
            <SessionAccess>
              <Orders />
            </SessionAccess>
          }
        />
      </Routes>
      <Footer />
    </div>
  );
};

const SessionAccess = ({ children }) => {
  const [session, setSession] = useAtom(sessionAtom);

  return session ? children : <Navigate to="/login" />;//SessionAccess, Korumalı bir bileşen olup yalnızca oturum açmış kullanıcıların erişimini sağlar. Oturum yoksa giriş sayfasına yönlendirir.
};

const NonSessionAccess = ({ children }) => {
  const [session, setSession] = useAtom(sessionAtom);

  return !session ? children : <Navigate to="/" />;//NonSessionAccess, Sadece oturum açmamış kullanıcılar için bileşeni render eder ve oturum açmış kullanıcıları ana sayfaya yönlendirir.
};

export default App;
