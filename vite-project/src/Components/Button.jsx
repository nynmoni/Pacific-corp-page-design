import React from 'react'
import Container from './Container'

const Button = ({text}) => {
  return (
    <div>
        <Container>
             <button className=' transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110  py-[15px] px-[30px] bg-[#89D32A] rounded-[10px] text-white font-bold text-[20px]'>{text}</button>

        </Container>
       
    </div>
  )
}

export default Button