import React from 'react'
import Container from './Container'


const OurservicesBtmbox = ({img,h4,p}) => {
  return (
    <>
    <Container>

        <div>
          
          <img src={img} alt="" className='pt-[40px] pl-[140px] pr-[140px]' />
             <div className='text-center mt-[30px]'>
               <h4 className='text-[25px]  font-bold leading-[32px]'>{h4}</h4>
             </div>

          <div className=' text-center mt-[20px]'>
            <p className='  w-[250px] ml-[45px] text-[16px] font-normal leading-[28px]'>{p}</p>
          </div>
        </div>
    </Container>
    
    </>
  )
}

export default OurservicesBtmbox