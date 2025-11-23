import React from 'react'
import Button from './Button'
import Container from './Container'
import bannerimg from '../assets/bannerimg.png'
import bannertopimg from '../assets/bannertopimg.png'

const Banner = () => {
  return (
    <>
      <Container>
        <div className='flex gap-[52px] relative'>
          <div>
            
             <img src={bannertopimg} alt="" className=' absolute top-[-120px] left-[-135px] z-[-1]'/>
            <h1 className=' w-[650px] h-[270px] text-[70px] font-bold leading-[90px] text-[#313131] pt-[130px] '>We Are Ready To Make Your New Life Happier.</h1> 
           <p className='text-[20px] font-normal leading-[36px] text-[#676767] pt-[150px] pb-[100px] w-[620px] h-[72px]'>We work with several leading insurance companies to secure insurance coverages tailored to meet your needs.</p>
            <Button text="Get a consultation" />
          </div>
          <div className='mt-[44px]  '>
           <img src={bannerimg} alt="" className='pr-[-30px] absolute top-[44px] right-[-75px]' />
          </div>
        </div>

      </Container>


    </>
  )
}

export default Banner