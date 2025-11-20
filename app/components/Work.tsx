import React from 'react'
import { workData } from '@/assets/assets'
import Image from 'next/image'
import { assets } from '@/assets/assets'

const Work = () => {
    return (
        <div id="my_work">
            <h4 className='text-center mb-2 text-lg font-Ovo'>My Portfolio</h4>
            <h2 className='text-center text-5xl font-Ovo'>My Latest Work</h2>
            <p className='text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo'>
                Welcome to my web Development portfolio! Explore a collection
                of Projects showcasing my expertise in Full Stack development.
            </p>

            <div className='grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] my-10 gap-5'>
                {workData.map((project, index) => (
                    <div
                        key={index}
                        className="aspect-square bg-cover bg-center rounded-lg relative 
                                    cursor-pointer group overflow-hidden"
                        style={{ backgroundImage: `url(${project.bgImage})` }}>
                                <div  className='bg-white w-10/12 rounded-md absolute bottom-5 left-1/2 
                                        -translate-x-1/2 py-3 px-5 flex items-center justify-between
                                        duration-500 group-hover:bottom-7 shadow-md'>
                                    <h2 className='font-semibold '>
                                    {project.title}
                                </h2>
                                <p className='text-sm text-gray-700'>
                                    {project.description}
                                </p>
                                <div className='border rounded-full border-black w-9 aspect-square
                            flex items-center justify-center shadow-[2px_2px_0_#000] group-hover:bg-gray-200 transition'>
                                <Image className='w-5' alt='send_icon'src={assets.send_icon}/>
                            </div>
                                </div>

                        

                        </div>


                ))}

            </div>
            <div>
                <a href="" className='w-max flex items-center justify-center gap-2 text-gray-700 border-[0.5px] border-gray-700 rounded-full y-3 px-10 mx-auto my-20 hover:bg-[#fcf4ff]  duration-500   '>
                    Show more <Image src={assets.right_arrow_bold} alt='right arrow' className='w-4'/>
                </a>
            </div>
        </div>
    )
}

export default Work
