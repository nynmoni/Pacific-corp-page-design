import React from 'react'
import Container from './Container'

import { FaArrowRight } from "react-icons/fa6";


const OurservicesTopBox = ({img,h5,p,h6}) => {
    return (
        <>
            <Container>
                <div className=' shadow-xl transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 '>
                    <img src={img} alt="" className='pt-[40px] pl-[140px] pr-[140px]' />
                    <h5 className='text-[25px] text-center font-bold leading-[32px] mt-[30px]'>{h5}</h5>

                    <div className=' text-center mt-[20px]'>
                        <p className='  w-[250px] ml-[45px] text-[16px] font-normal leading-[28px]'>{p}</p>
                    </div>

                    <div className='flex gap-[10px] text-center'>

                        <div>
                            <h6 className=' pl-[130px] text-[18px] pt-[10px] font-bold text-[#313131]'> {h6} </h6>
                        </div>
                        <div className='pt-[18px] pb-[40px]'><FaArrowRight /></div>
                    </div>
                </div>


            </Container>

        </>
    )
}

export default OurservicesTopBox