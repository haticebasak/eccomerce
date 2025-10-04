import React from 'react'
import Title from '../components/Title'
import {assets} from '../assets/assets'
import NewSletterBox from '../components/NewsletterBox';

const About = () => {
  return (
    <div>

      <div className='tet-2xl text-center pt-8 border-t'>
         <Title text1={'Hakkımız'} text2={'da'}/>
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
           <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
           <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
              <p>Basak, yenilik tutkusundan ve insanların çevrimiçi alışveriş yapma isteğinde devrim yaratma arzusundan doğdu. Yolculuğumuz basit bir fikirle başladı: müşterilerin evlerinin rahatlığında çok çeşitli ürünleri kolayca keşfedebilecekleri ve satın alabilecekleri bir platform sağlamak. </p>
              <p>Kuruluşumuzdan bu yana, her zevke ve tercihe hitap eden yüksek kaliteli ürünlerden oluşan çeşitli bir seçki oluşturmak için yorulmadan çalıştık. Bu seçkide güvenilir marka ve tedarikçilerden temin edilen geniş bir koleksiyon sunuyoruz.</p>
              <b className='text-gray-800'>Misyonumuz</b>
              <p>Basak olarak misyonumuz, müşterilerimize seçenek, kolaylık ve güven sunmaktır. Tarama ve siparişten teslimata ve ötesine kadar beklentileri aşan sorunsuz bir alışveriş deneyimi sunmaya kendimizi adadık. </p>
           </div>
      </div>
      
      <div className='text-xl py-4'>
         <Title text1={'NEDEN'} text2={'BİZİ SEÇMELİSİNİZ'}/>
      </div>
      
      <div className='flex flex-col md:flex-row text-sm mb-20'>
          <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'> 
             <b>Kalite Güvencesi:</b>
             <p className='text-gray-600'>Sıkı kalite standartlarımızı karşıladığından emin olmak için her ürünü titizlikle seçiyor ve inceliyoruz.</p>
          </div>
          <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'> 
             <b>Kolaylık:</b>Kullanıcı dostu arayüzümüz ve sorunsuz sipariş sürecimizle alışveriş hiç bu kadar kolay olmamıştı. 
             <p className='text-gray-600'></p>
          </div>
          <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'> 
             <b>Müşteri Hizmetleri:</b>
             <p className='text-gray-600'>Kendini işine adamış profesyonellerden oluşan ekibimiz, memnuniyetinizin en üst düzeyde olmasını sağlayarak size yardımcı olmak için burada.</p>
          </div>  
      </div>
    <NewSletterBox/>
    </div>
  )
}

export default About
