/** @type {import('tailwindcss').Config} */

const config = {
    content:[
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
],

    theme: {
    extend: {
        colors: {
        lightHover: "#fcf4ff",
        darkHover: "#2a004a",
        darkTheme: "#11001f",
    },
    fontFamily: {
        outfit: ["Outfit", "sans-serif"],
        ovo: ["Ovo", "serif"],
    },
    boxShadow:{
        'black':' 4px 4px 0 #000',
        'white':'4px 4px 0 #fff',
    },
    gridTemplateCol:{
            'auto':'repeat(auto-fit,minimax(200px,1fr))',   
    }

    },
    },
    darkMode:'selctor',
        plugins: [],
};

export default config;
