import React from 'react'


const Footer = () => {
  return (
    <div>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
       
        <div>
            <p className='text-xl font-medium mb-5'>KURUMSAL</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>Anasayfa</li>
                <li>Hakkımızda</li>
                <li>Teslimat</li>
                <li>Gizlilik Politikası</li>
            </ul>
        </div>
        <div>
            <p className='text-xl font-medium mb-5'>İLETİŞİME GEÇİN</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                 <li>05073189213</li>
                 <li>iletisim@basakstore.com</li>
            </ul>
        </div>
      </div>
        <div>
            <hr />
            <p className='py-5 text-sm text-center'>Telif Hakkı 2024@ basakstore.com - Tüm Hakları Saklıdır.</p>
        </div>
    </div>
  )
}

export default Footer
