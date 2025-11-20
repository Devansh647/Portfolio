import React from 'react'
import Image from 'next/image'
import { assets } from '@/assets/assets'
const Footer = () => {
  return (
    <div>
      <div>
        <Image src={assets.logo} alt='logo' className='w-36 mx-auto mb-2'/>
          <div className='w-max flex items-center gap-2 mx-auto'>
            <Image src={assets.mail_icon} alt='mail_icon' className='w-6'/>
            devanshindoliyan2123@gmail.com
          </div>
      </div>
      <div className='text-center sm:flex items-center justify-between border-t border-gray-400 mx-[10%] mt-12 py-6 '>
        <p className=''>© 2025 Devansh Indoliyan. All rights reserved.</p>
        <ul className='flex items-center gap-10  justify-center mt-4 sm:mt-10'>
          <li><a rel="noopener noreferrer" href="https://github.com/Devansh647"                target='_blank' className='underline'>GitHub</a></li>
          <li><a rel="noopener noreferrer" href="https://www.linkedin.com/in/devansh-indoliyan/"target='_blank' className='underline'>Linkedln</a></li>
          <li><a rel="noopener noreferrer" href="https://leetcode.com/u/Devansh_Indoliyan2123/"target='_blank' className='underline'>LeetCode</a></li>
        </ul>
      </div>
    </div>
  )
}

export default Footer
