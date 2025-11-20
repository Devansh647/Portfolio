import React from 'react'
import Image from 'next/image'
import {assets} from '@/assets/assets'
interface HeaderProps {
  isDarkMode: boolean;
}
const Header : React.FC<HeaderProps> = ({ isDarkMode }) => {
    return (
        <div  id='home' className='w-11/12 max-w-3xl  text-center mx-auto  h-screen  flex flex-col items-center justify-center gap-4'>
                <div>
                    <Image src={assets.profile_img} alt="Profile_image" className='rounded-full w-32' />
                </div>
                <h3 className='flex items-end gap-2 text-xl md:text-2xl mb-3 font-Ovo'>
                    Hi! I&apos;m Devansh Indoliyan <Image src={ assets.hand_icon} alt='hand_icon' 
                    className='w-6'/>
                </h3>
                <h1 className='text-3xl sm:text-6xl lg:text-[66px] font-Ovo'>
                        Full Stack Developer based in India
                </h1>
                <p className='max-w-2xl mx-auto font-Ovo'>
                        I am a Full Stack web Developer from India with 2 years of experience 
                        in multiple companies like microsoft, google.
                </p>
                <div className='flex flex-col sm:flex-row items-center gap-4 mt-4 '>
                    <a href="#contact_me" className='px-10 py-3 border border-white  rounded-full bg-black text-white flex items-center gap-2'>Contact me <Image className='w-4' src={assets.right_arrow_bold} alt='contact_me'/></a>
                    <a href="/sample-resume.pdf" download className='px-10 py-3 border
                    rounded-full border-gray-500 flex items-center gap-2 '>my resume  <Image className='w-4' src={assets.download_icon} alt='contact_me'/>
                        </a>
                </div>
        </div>
    )
}

export default Header
