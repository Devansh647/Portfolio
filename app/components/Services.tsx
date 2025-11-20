import React from 'react'
import { serviceData } from '@/assets/assets'
import Image from 'next/image'
import { assets } from '@/assets/assets'
const Services = () => {
    return (
        <div id="services" className='w-full px-[12%] py-10 scroll-mt-20'>
            <h4 className='text-center mb-2 text-lg font-Ovo'>What I offers</h4>
            <h2 className='text-center text-5xl font-Ovo'>My Services</h2>
            <p className='text-center max-w-2xl mx-auto mt-5  mb-12 font-Ovo'>I am a Full Stack web Developer fom India, with 2 years 
            of Experience in multiple  companies like microsoft and google  </p>
            <div className='grid gap-6 my-10 grid-cols-[repeat(auto-fit,minmax(200px,1fr))]'>
                {serviceData.map(({icon,title,description,link},index)=> (
                    <div key={index} className='border border-gray-400 rounded-lg px-8 py-12
                    hover:shadow-black cursor-pointer hover:-translate-y-1 duration-500 hover:shadow-[4px_4px_0_#000]  hover:bg-[#fcf4ff]'>
                        <Image src={icon} className='w-10' alt='icon_image'/>
                        <h3 className='text-lg my-4 text-gray-700'>{title}</h3>
                        <p className='text-sm text-gray-600 leading-5'>{description}</p>
                        <a href={link}>Read more <Image src={assets.right_arrow} alt='right_arrow' className='w-4'/></a>
                    </div>
                ))}
            </div>
        </div>

    )
}

export default Services
