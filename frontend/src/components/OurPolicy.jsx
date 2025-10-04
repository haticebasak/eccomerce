import React from 'react';
import exchangeIcon from '../assets/exchange_icon.png'; 
import qualityIcon from '../assets/quality_icon.png';  
import supportimg from '../assets/support_img.png';    

const OurPolicy = () => {
  return (
    <div className='flex flex-col sm:flex-row justify-around gap-12 sm:gap-2 text-center py-20 text-xs sm:text-sm md:text-base text-gray-700'>
      <div>
        <img src={exchangeIcon} className='w-12 m-auto mb-5' alt="" /> 
        <p className='font-semibold'>Kolay Değişim Politikası</p>
        <p className='text-gray-400'>Sorunsuz değişim politikası sunuyoruz</p>
      </div>
      <div>
        <img src={qualityIcon} className='w-12 m-auto mb-5' alt="" />
        <p className='font-semibold'>7 Gün İade Politikası</p>
        <p className='text-gray-400'></p>
      </div>
      <div>
        <img src={supportimg} className='w-12 m-auto mb-5' alt="" /> 
        <p className='text-gray-400'>7/24 müşteri desteği sağlıyoruz </p>
      </div>
      
    </div>
  );
};

export default OurPolicy;
