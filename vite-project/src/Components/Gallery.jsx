import React from 'react'
import galleryimg1 from '../assets/galleryimg1.png'
import galleryimg2 from '../assets/galleryimg2.png'
import galleryimg3 from '../assets/galleryimg3.png'
import Testimonial from './Testimonial'
import testimonialimg1 from '../assets/testimonialimg1.png'
import testimonialimg2 from '../assets/testimonialimg2.png'
import testimonialimg3 from '../assets/testimonialimg3.png'
import Container from './Container'

const Gallery = () => {
  return (
    <>
    <Container>

        <div>
          <h4 className='text-[16px] text-center mt-[130px]  font-bold text-[#89D32A]  uppercase '>our tips for you</h4>
          <div className=' border-b-2 border-black border-dashed w-[260px] m-auto mt-[20px]'></div>
          <h2 className='text-[40px] font-bold text-[#313131] text-center leading-[48px] mt-[30px]'>Reinventing Your Protection</h2>
          <div className='w-[570px] m-auto mt-5'>
            <p className='text-[16px] font-normal leading-[26px] text-[#676767] text-center'>We share common trends, strategies ideas, opinion, short & log stories from the team behind company</p>
          </div>
        </div>
        <div className='flex gap-[52px] justify-between mt-[48px]'>
           <div>
            <img src={galleryimg1} alt=""  className=''/>
           </div>
           <div>
            <img src={galleryimg2} alt="" />
            <h3 className='text-[25px] font-semibold leading-[40px] mt-[20px] text-[#313131] pl-[35px] text-center w-[320px] h-[120px]'>How to prevent and protect your family from Carbon monoxide</h3>
            <p className='text-[16px] font-normal leading-[26px] text-[#676767] w-[308px] pl-[42px] mt-[10px] h-[78px] text-center'>We share common trends, strategies ideas, opinion, short & log stories from the team behind company.</p>
           </div>
           <div>
            <img src={galleryimg3} alt="" />
           </div>
        </div>

         <div>
          <h4 className='text-[16px] text-center mt-[130px]  font-bold text-[#89D32A] uppercase '>testimonial</h4>
          <div className=' border-b-2 border-black border-dashed w-[260px] m-auto mt-[20px]'></div>
          <h2 className='text-[40px] font-bold text-[#313131] text-center leading-[48px] mt-[30px]'>What Our Customer Have To Says</h2>
          <div className='w-[570px] m-auto mt-5'>
            <p className='text-[16px] font-normal leading-[26px] text-[#676767] text-center'>We share common trends, strategies ideas, opinion, short & log stories from the team behind company</p>
          </div>
        </div>
        <div className='flex justify-between pl-[50px] gap-[30px] mt-[48px]'>
            <Testimonial img={testimonialimg1} />
            <Testimonial img={testimonialimg2} />
            <Testimonial img={testimonialimg3} />
        </div>
        
    </Container>
    
    </>
  )
}

export default Gallery