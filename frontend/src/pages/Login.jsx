import React, { useState } from "react";
import { useAtom } from "jotai";
import { sessionAtom } from "../store/jotai";
import { message } from "antd";
import axios from "axios";

const Login = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [session, setSession] = useAtom(sessionAtom);
  const [messageApi, contextHolder] = message.useMessage();

  const showError = (text) => {
    messageApi.open({
      type: "error",
      content: text,
    });
  };

  const [currentState, setCurrentState] = useState("Kayıt Ol");

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    try {
      if (currentState === "Giriş") {
        const { data } = await axios.post("http://localhost:5001/user/login", {
          email,
          password,
        });
        console.log(data)
        setSession(data?.userid);
      }else if (currentState === "Kayıt Ol") {
        const { data } = await axios.post("http://localhost:5001/user/register", {
          name,
          email,
          password,
        });
        console.log(data)
        setSession(data?.userid);
      }
    } catch (error) {
      console.log("error")
    }
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800"
    >
      {contextHolder}
      <div className="inline-flex items-center gap-2 mb-2 mt-10">
        <p className="prata-regular text-3xl">{currentState}</p>
        <hr className="border-none h-[1.5px] w-8 bg-gray-800" />
      </div>
      {currentState === "Giriş" ? (
        ""
      ) : (
        <input
          value={name}
          onChange={(e) => {
            setName(e.target.value);
          }}
          type="text"
          className="w-full px-3 py-2 border border-gray-800"
          placeholder="Ad"
          required
        />
      )}
      <input
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
        }}
        type="email"
        className="w-full px-3 py-2 border border-gray-800"
        placeholder="E-posta"
        required
      />
      <input
        value={password}
        onChange={(e) => {
          setPassword(e.target.value);
        }}
        type="password"
        className="w-full px-3 py-2 border border-gray-800"
        placeholder="Şifre"
        required
      />
      <div className="w-full flex justify-between text-sm mt-[-8px]">
        <p className="cursor-pointer">Şifrenizi mi unuttunuz?</p>
        {currentState === "Giriş" ? (
          <p
            onClick={() => setCurrentState("Kayıt Ol")}
            className="cursor-pointer"
          >
            Hesap Oluşturun
          </p>
        ) : (
          <p
            onClick={() => setCurrentState("Giriş")}
            className="cursor-pointer"
          >
            Giriş Yapın
          </p>
        )}
      </div>
      <button className="bg-black text-white font-light px-8 py-2 mt-4">
        {currentState === "Giriş" ? "Oturum Aç" : "Kayıt Ol"}
      </button>
    </form>
  );
};

export default Login;
