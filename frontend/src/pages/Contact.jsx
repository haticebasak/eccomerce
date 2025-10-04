import React from 'react'
import Title from '../components/Title'
import {assets} from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const Contact = () => {
  return (
    <div>
      
      <div className='text-center text-2xl pt-10 border-t'>
         <Title text1={'BİZE'} text2={'ULAŞIN'}/>
      </div>

      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28'>
         <img className='w-full md:max-w-[480px]' src={assets.contact_img} alt=''/>
         <div className='flex flex-col justify-center items-start gap-6'>
            <p className='font-semibold text-xl text-gray-600'>Mağazamız</p>
            <p className='text-gray-500'>Tuzla İstasyon <br/> İstanbul,TÜRKİYE</p>
            <p className='text-gray-500'>Telefon: 0507-318-92-13 <br/>E-posta: admin@basak.com</p>
            <p className='font-semibold text-xl text-gray-600'>Basak'da Kariyer</p>
            <p className='text-gray-500'>ekiplerimiz ve iş ilanları hakkında daha fazla bilgi edinin.</p>
            <button className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500'>İş İlanlarını Keşfedin</button>
         </div>
      </div>

      <NewsletterBox/>
    </div>
  )
}

export default Contact
