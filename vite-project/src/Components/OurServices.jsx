import React from 'react'
import Container from './Container'
import home from '../assets/home.png'
import life from '../assets/life.png'
import car from '../assets/car.png'
import banner2 from '../assets/banner2.png'
import icon1 from '../assets/icon1.svg'
import icon2 from '../assets/icon2.svg'
import btmboximg1 from '../assets/btmboximg1.png'
import btmboximg2 from '../assets/btmboximg2.png'
import btmboximg3 from '../assets/btmboximg3.png'
import btmboximg4 from '../assets/btmboximg4.png'
import OurservicesTopBox from './OurservicesTopBox'
import OurservicesBtmbox from './OurservicesBtmbox'




const OurServices = () => {
  return (
    <>
      <Container>
        <div>
          <h4 className='text-[16px] text-center mt-[125px]  font-bold text-[#89D32A]  '>OUR SERVICES</h4>
          <div className=' border-b-2 border-black border-dashed w-[260px] m-auto mt-[20px]'></div>
          <h2 className='text-[40px] font-bold text-[#313131] text-center leading-[48px] mt-[30px]'>Insurance made simple for you</h2>
          <div className='w-[570px] m-auto mt-5'>
            <p className='text-[16px] font-normal leading-[26px] text-[#676767] text-center'>We work with several leading insurance companies to secure insurance coverages tailored to meet your needs.</p>
          </div>
        </div>
        <div className='flex justify-between '>
          <div className='mt-[103px]'>
            <OurservicesTopBox
              img={home}
              h5="Home insurance" p="Home insurance is a type of insurance policy that provides cover for your home."
              h6="Learn more"
            />
          </div>
          <div className='mt-[48px]'>
            <OurservicesTopBox
              img={life}
              h5=" Life Insurance"
              p="Helping you bridge gaps in your health care coverage duringtimes transition"
              h6="Learn more"
            />
          </div>
          <div className='mt-[103px]'>
            <OurservicesTopBox
              img={car}
              h5="Car insurance"
              p="Car insurance is a type of insurance policy that provides cover for your car."
              h6="Learn more"
            />
          </div>
        </div>
        <div className="bg-[url(./assets/banner2.png)]  bg-no-repeat bg-center bg-cover h-[100vh] w-[100%] mt-[130px] relative">
          <div className='transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110  bg-white w-[447px] h-[492px] rounded-2xl absolute top-[50px] left-[45px] shadow-xl/20'>
            <div className='py-[48px] pl-[55px] pr-[36px] '>
              <img src={icon1} alt="" />
              <p className='text-[25px] font-semibold text-[#676767] mt-[20px] mb-[30px] leading-[40px]'>This platform is one of the best companies I have dealt with in Indonesia. They’re always happy to help, and i wouldn’t hesitate to recommend them.</p>
              <h5 className='text-[20px] font-bold leading-[28px] text-[#313131]'>Daniel Anderson</h5>
              <div className='flex gap-[8px] mt-[10px]'>
                <img src={icon2} alt="" />
                <h6 className='text-[16px] italic text-[#676767]'>Verified customer</h6>
              </div>
            </div>
          </div>

        </div>

        
         <div>
          <h4 className='text-[16px] text-center mt-[125px]  font-bold text-[#89D32A] uppercase '>your benefits</h4>
          <div className=' border-b-2 border-black border-dashed w-[260px] m-auto mt-[20px]'></div>
          <h2 className='text-[40px] font-bold text-[#313131] text-center leading-[48px] mt-[30px]'>We’re Your Right Insurance Advocate</h2>
          <div className='w-[570px] m-auto mt-5'>
            <p className='text-[16px] font-normal leading-[26px] text-[#676767] text-center'>We work with several leading insurance companies to secure insurance coverages tailored to meet your needs.</p>
          </div>
        </div>


        <div className='flex justify-between'>
          <div className='mt-[103px]'>
          <OurservicesBtmbox img={btmboximg1} h4="We’re unbiased" p="Our online tools help you decide whatproduct is best for you. We’re here to insurance plan you choose."/>
        </div>
      
           
        <div className='bg-white w-[370px] h-[350px] rounded-2xl mt-[48px] shadow-xl/20 '>
          
          <img src={life} alt="" className='pt-[40px] pl-[140px] pr-[140px]' />
             <div className='pl-[50px] mt-[30px]'>
               <h4 className='text-[25px]  font-bold leading-[32px]'>We have the best prices</h4>
             </div>

          <div className=' text-center mt-[20px]'>
            <p className='  w-[250px] ml-[45px] text-[16px] font-normal leading-[28px]'>Our insurance plans offers are priced the same everywhere else. We just make them easier for you to find.</p>
          </div>
        </div>
        <div>
           <div className='mt-[103px]'>
          <OurservicesBtmbox img={btmboximg2} h4="We’re your insurance advocate" p="We will deal with the insurance companies for you, even after you’ve bought your plan."/>
        </div>
        </div>
        </div>

        <div className='flex justify-center gap-[100px]'>
           <div className='mt-[85px]'>
          <OurservicesBtmbox img={btmboximg3} h4="We’re availabe 24/7" p="We have your back 24/7 between our online chat function, email and telephone support."/>
        </div>
         <div className='mt-[85px]'>
          <OurservicesBtmbox img={btmboximg4} h4="We make insurance simple" p="We’re commited to making applying for insurance as simple as can be for our customers."/>
        </div>
        </div>

      </Container>

    </>
  )
}

export default OurServices