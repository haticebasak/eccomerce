import React, { useContext, useEffect, useState, useRef } from 'react';
import { ShopContext } from '../context/ShopContext';
import search_icon from '../assets/search_icon.png';
import cross_icon from '../assets/cross_icon.png';
import { useLocation } from 'react-router-dom';

const SearchBar = () => {
  const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext);
  const [visible, setVisible] = useState(false);
  const location = useLocation();
  const inputRef = useRef(null); 

  // Arama input'unu kontrol eder ve günceller
  const handleSearch = (event) => {
    const searchValue = event.target.value;
    setSearch(searchValue); // Arama kutusunu günceller
  };

  // Arama kutusunu temizler
  const handleClearSearch = () => {
    setSearch(''); // Sadece arama kutusundaki metni temizler
    inputRef.current.focus(); 
  };

  // Sayfa değişikliklerine göre arama bileşeninin görünürlüğünü kontrol eder
  useEffect(() => {
    if (location.pathname.includes('collection')) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, [location]);

  return showSearch && visible ? (
    <div className='border-t border-b bg-gray-50 text-center px-5 py-5'>
      <div className='inline-flex items-center justify-center border border-gray-400 px-5 py-2 mx-3 rounded-full w-3/4 sm:w-1/2'>
        <input
          ref={inputRef} // Input referansı 
          value={search}
          onChange={handleSearch}
          className='flex-1 outline-none text-sm'
          type='text'
          placeholder='Arama'
        />
        <img className='w-4' src={search_icon} alt='search' />
        {/* Sadece arama terimi varsa temizleme butonunu göster */}
        {search && (
          <button onClick={handleClearSearch} className='ml-2'>
            <img className='w-3 cursor-pointer' src={cross_icon} alt='clear' />
          </button>
        )}
      </div>
      <img
        onClick={() => setShowSearch(false)}
        className='inline w-3 cursor-pointer'
        src={cross_icon}
        alt='close'
      />
    </div>
  ) : null;
};

export default SearchBar;
