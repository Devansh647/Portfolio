import Image from 'next/image'
import { assets } from '@/assets/assets'
import { useRef } from 'react';
import { useEffect, useState } from 'react';


const NavBar=({isDarkMode,setIsDarkMode})=> {
    

    const sideMenuRef = useRef<HTMLUListElement>(null);

    const openMenu = () => {
        if (sideMenuRef.current) {
            sideMenuRef.current.style.transform = 'translateX(-16rem)';
        }
    };

    const closeMenu = () => {
        if (sideMenuRef.current) {
            sideMenuRef.current.style.transform = 'translateX(16rem)';
        }
    };
    const [isScroll, setIsScroll] = useState(false);
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScroll(true);
            } else {
                setIsScroll(false);
            }
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);



    return (
        <>
            <div  className='fixed top-0 right-0 w-11/12 -z-10 translate-y-[-80%] dark:hidden'>
                <Image src={assets.header_bg_color} alt="bg img" className='w-full' />
            </div>
            <nav className={`w-full fixed px-5 lg:px-8 xl:px-[8%]
            py-6 flex items-center justify-between z-5 ${isScroll ? "bg-white/50 backdrop-blur-lg shadow-sm" : ""}`} >
                <a href="#home" >
                    <Image src={assets.logo} className='w-28 cursor-pointer mr-14' alt="go to logo" />
                </a>
                <ul className={`hidden md:flex items:center gap-6 
                            lg:gap-8 rounded-full px-12 py-3 bg-white
                            ${isScroll?"":"shadow-sm bg-opacity-50"}`}>
                    <li className='font-Ovo'><a href="#home">Home </a></li>
                    <li className='font-Ovo'><a href="#about_me">About me </a></li>
                    <li className='font-Ovo'><a href="#services">Services </a></li>
                    <li className='font-Ovo'><a href="#my_work"> My Work</a></li>
                    <li className='font-Ovo'><a href="#contact_me">Contact Me </a></li>

                </ul>
                <div className='flex items-center gap-4'>

                    <button onClick={()=>setIsDarkMode((prev:boolean)=>!prev)} type="button" aria-label="Toggle dark mode" >
                        <Image className='w-6 cursor-pointer' src={isDarkMode?assets.sun_icon: assets.moon_icon} alt="moon icon" />
                    </button>

                    <a href="#contact_me" className='hidden lg:flex items:center gap-3
                        px-10 py-2.5 border border-grey-500 rounded-full ml:4 font-Ovo '>
                        Contact </a>

                    <button type="button" aria-label="Toggle dark mode" onClick={openMenu} className='block md:hidden ml:3'>
                        <Image src={assets.menu_black} alt='menu_black logo' className='w-6' />
                    </button>

                </div>
                {/* here we add mobile menu navbar  */}
                <ul
                    ref={sideMenuRef}
                    className="flex md:hidden flex-col gap-4 py-20 px-10 fixed -right-64
                    top-0 bottom-0 z-50 h-screen bg-rose-50 transition duration-500"
                >
                    {/* Close icon inside an <li> (valid HTML) */}
                    <li className="list-none">
                        <button
                            onClick={closeMenu}
                            className="absolute right-6 top-6"
                            aria-label="Close menu"
                        >
                            <Image
                                src={assets.close_black}
                                alt="close menu"
                                className="w-5 cursor-pointer"
                            />
                        </button>
                    </li>

                    <li className='font-Ovo' onClick={closeMenu}><a href="#home">Home</a></li>
                    <li className='font-Ovo' onClick={closeMenu}><a href="#about_me">About me</a></li>
                    <li className='font-Ovo' onClick={closeMenu}><a href="#services">Services</a></li>
                    <li className='font-Ovo' onClick={closeMenu}><a href="#my_work">My Work</a></li>
                    <li className='font-Ovo' onClick={closeMenu}><a href="#contact_me">Contact Me</a></li>
                </ul>


            </nav>
        </>
    );
}

export default NavBar
