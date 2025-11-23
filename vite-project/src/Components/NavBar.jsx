import React from 'react'
import Container from './Container'
import logo from '../assets/logo.png'
import Button from './Button'

const NavBar = () => {
    return (
        <>
            <nav>
                <Container>
                    <div className='flex  items-center justify-between relative'>
                       <div className=' flex gap-5 mt-[50px]'>
                         <img src={logo} alt="" />
                        <h2 className='text-[35px] font-bold text-[#313131]'>Pacific Corp.</h2>
                       </div>

                        <div className='text-[16px] font-normal text-[#676767] mt-[67px]'>
                            <ul className='flex gap-[60px] '>
                            <li><a href="#">Home</a></li>
                            <li><a href="#">Pages</a></li>
                            <li><a href="#">Services</a></li>
                            <li><a href="#">Portfolio</a></li>
                            <li><a href="#">Blog</a></li>
                            <li><a href="#">Contact Us</a></li>
                        </ul>
                        </div>
                        <div className='mt-[50px]'>
                          <Button text="Call now"/>
                        </div>
                    </div>

                </Container>
            </nav>

        </>
    )
}

export default NavBar