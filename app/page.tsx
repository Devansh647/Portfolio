'use client'
import Navbar from './components/NavBar';
import Header from './components/Header';
import AboutMe from './components/AboutMe';
import Services from './components/Services';
import Work from './components/Work';
import ContactMe from './components/ContactMe';
import Footer from './components/Footer';
import { useState, useEffect } from 'react';

export default function Home() {

  // ✅ Detect theme BEFORE first render (No useEffect needed)
  const [isDarkMode, setIsDarkMode] = useState(false);
  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (localStorage.theme === 'dark' ||(!('theme' in localStorage) &&window.matchMedia('(prefers-color-scheme: dark)').matches))
        {
          setIsDarkMode(true)
      }else{
        setIsDarkMode(false)
      }
    }
    },[]);

  // Apply theme when isDarkMode changes
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.theme = '';
    }
  }, [isDarkMode]);

  return (
    <>
      <Navbar  isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode}/>
      <Header isDarkMode={isDarkMode} />
      <AboutMe />
      <Services />
      <Work />
      <ContactMe />
      <Footer />
    </>
  );
}
