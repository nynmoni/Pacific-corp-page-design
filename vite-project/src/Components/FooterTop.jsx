import React from 'react'
import logo from '../assets/logo.png'
import footericon1 from '../assets/footericon1.png'
import footericon2 from '../assets/footericon2.png'
import footericon3 from '../assets/footericon3.png'
import footericon4 from '../assets/footericon4.png'
import Button from './Button'

const FooterTop = () => {
    return (
        <>
            <footer>
                <div className='bg-[#313131]'>
                    <div className=' justify-center'>

                        <h2 className=' pl-[390px] pr-[390px] text-[40px] font-bold leading-[60px] text-white pt-[130px]  text-center '>Ready To Get Insured? Submit Your Request And Hear Back As Soon As Tomorroe.</h2>
                        <div className='flex gap-[8px] justify-center mt-[20px]'>
                            <div>
                                <input type="email" placeholder=' Your Email' className='w-[320px] h-[56px] bg-white rounded-[5px]' />
                            </div>
                            <div>
                                <Button text="Get started"></Button>
                            </div>
                        </div>
                        <div className=' justify-center pb-[130px] pl-[560px]'>
                            <p className='text-center w-[555px] h-[55px] text-[16px] font-normal leading-[28px] text-white mt-[30px] mb-[130px]'>Get a response tomorrow if you submit by 9pm today. If we received after 9pm will get a reponse the following day.</p>
                        </div>
                    </div>

                </div>

                <div className='flex justify-between mx-[135px] my-[135px]  '>

                    <div className='  '>
                        <div className='flex gap-[15px]'>
                            <img src={logo} alt="" />
                            <h4 className='text-[26px] font-bold text-[#313131]'>Pacific Corp.</h4>
                        </div>
                        <p className='text-[16px] font-normal leading-[28px] text-[#676767] w-[223px] pt-[15px]'>Build a modern and creative website with crealand</p>
                        <div className='flex gap-[6px] pt-[32px] '>
                            <div>
                                <img src={footericon1} alt="" />
                            </div>
                            <div>
                                <img src={footericon2} alt="" />
                            </div>
                            <div>
                                <img src={footericon3} alt="" />
                            </div>
                            <div>
                                <img src={footericon4} alt="" />
                            </div>

                        </div>

                    </div>

                   
                    <div>
                        <ul>
                            <li><a href="#"><span>Product</span></a></li>
                            <li><a href="#">Landingpage</a></li>
                            <li><a href="#">Features</a></li>
                            <li><a href="#">Documentation</a></li>
                            <li><a href="#">Referral Program</a></li>
                            <li><a href="#">Pricing</a></li>
                        </ul>
                    </div>
                    <div>
                        <ul>
                            <li><a href="#"><span>Services</span></a></li>
                            <li><a href="#">Documentation</a></li>
                            <li><a href="#">Design</a></li>
                            <li><a href="#">Themes</a></li>
                            <li><a href="#">Illustrations </a></li>
                            <li><a href="#">UI Kit</a></li>
                        </ul>
                    </div>
                    <div>
                        <ul>
                            <li><a href="#"><span>Company</span></a></li>
                            <li><a href="#">About</a></li>
                            <li><a href="#">Terms</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Careers </a></li>

                        </ul>
                    </div>
                    <div>
                        <ul>
                            <li><a href="#"><span>More</span></a></li>
                            <li><a href="#">Documentation</a></li>
                            <li><a href="#">License</a></li>
                            <li><a href="#">Changelog </a></li>


                        </ul>
                    </div>
            
                </div>

            </footer>
        </>
    )
}

export default FooterTop