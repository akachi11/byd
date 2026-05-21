import React from 'react'

const AboutPage = () => {
    return (
        <div>
            <video src="https://www.byd.com/material/byd-site/america-public/new-about-byd/banner/en/BYD-Global-Brand-Video_EN_0603_1080.mp4" controls className='w-full' />

            <div className='lg:relative'>
                <div className='text-center px-10 text-sm py-8 lg:absolute lg:mt-16 lg:text-white lg:px-48'>
                    <p className='font-semibold lg:text-3xl'>About BYD</p>
                    <p className='mt-4 lg:text-lg font-light'>Founded in 1994, BYD is a high-tech company devoted to leveraging technological innovations for a better life. After more than 31 years of rapid growth, BYD has played a significant role in industries related to electronics, auto, renewable energy and rail transit. With a focus on energy acquisition, storage, and application, BYD offers comprehensive zero-emission new energy solutions. As a company listed on both the Hong Kong Stock Exchange and Shenzhen Stock Exchange, its annual revenue in 2024 exceeds RMB 700 billion.</p>
                </div>
                <img src="https://www.byd.com/material/byd-site/ar/p3/about_byd_pc.png" alt="" />
            </div>

            <div className='lg:relative'>
                <div className='text-center w-full px-6 text-sm py-8 lg:absolute lg:mt-16 lg:text-white lg:px-40'>
                    <p className='font-semibold lg:text-4xl mb-8'>DM-i Ultra-low Fuel Consumption</p>
                    <div className='flex gap-4 justify-center lg:gap-24'>
                        <p className='mt-4 lg:text-lg font-light'>2.9L/100km <br /> Fuel Consumption at Low SOC</p>

                        <p className='mt-4 lg:text-lg font-light'>46.06% <br /> World Leading Thermal Efficiency</p>

                        <p className='mt-4 lg:text-lg font-light'>2,100 km <br /> Super Long Range</p>
                    </div>
                </div>
                <img src="https://www.byd.com/material/byd-site/ar/p7/DMI-PC.jpg" alt="" />
            </div>

            <div className='lg:relative text-white'>
                <p className='font-semibold lg:text-5xl absolute top-0 mt-8 text-center w-full'>DM-p Super Power</p>
                <p className='mt-4 lg:text-lg font-light absolute bottom-0 mb-8 text-center w-full'>0-100km/h acceleration in 4.3 seconds</p>
                <img src="https://www.byd.com/material/byd-site/ar/p8/pc_dmp.jpg" alt="" />
            </div>
        </div>
    )
}

export default AboutPage