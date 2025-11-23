import React from 'react'
import star from '../assets/star.png'
import icon2 from '../assets/icon2.svg'
import Container from './Container'

const Testimonial = ({img}) => {
  return (
    <>

    <Container>

    <div className='bg-white shadow-xl/20 rounded-[10px] w-[370px] h-[342px] mb-[130px] transition delay-200 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110  '>
        <div className='flex pt-[52px] pl-[55px] gap-[8px]'>
            <img src={star} alt="" />
            <img src={star} alt="" />
            <img src={star} alt="" />
            <img src={star} alt="" />
            <img src={star} alt="" />
        </div>
        <p className='w-[258px]  pt-[20px] pl-[55px] text-start pb-[30px] h-[128px] text-[16px] font-normal leading-[32px] text-[#676767]'>I received great customer service from the specialists who helped me. I would recommend to anyone who wants quality.</p>
        <div className=' flex mt-[70px] gap-[16px] pl-[55px]'>
            <div className='mt-[10px]'>
                <img src={img} alt="" />
            </div>
            <div className=''>
                <h6 className='text-[20px] font-semibold text-[#313131]'>Viola Manisa</h6>
                <div className='flex'>
                    <img src={icon2} alt="" />
                    <p className='text-[14px] italic text-[#676767]'>Verified customer</p>
                </div>
            </div>
        </div>
    </div>
    </Container>
    
    </>
  )
}

export default Testimonial