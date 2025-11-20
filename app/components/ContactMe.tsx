'use client'
import React, { useState } from 'react'
import { assets } from '@/assets/assets'
import Image from 'next/image'

const ContactMe = () => {
    const [result, setResult] = useState("");

    const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setResult("Sending...");

        const form = event.currentTarget;
        const formData = new FormData(form);

        // Your Web3Forms API key
        formData.append("access_key", "027b9e4a-369a-4f4b-8a49-37065470af68");

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (data.success) {
            setResult("Form Submitted Successfully");
            form.reset();
        } else {
            console.log("Error", data);
            setResult(data.message);
        }
    };

    return (
        <div
            id="contact_me"
            className="
                w-full px-[12%] py-10 scroll-mt-20 
                bg-[url('/footer-bg-color.png')] bg-no-repeat bg-center 
                bg-[length:90%_auto]
            "
        >
            <h4 className="text-center mb-2 text-lg font-Ovo">Contact Me</h4>
            <h2 className="text-center text-5xl font-Ovo"></h2>

            <p className="text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo">
                I&apos;d Love to hear from you! If you have any questions, comments or feedback,
                please use the form.
            </p>

            {/* FIX: onSubmit instead of onClick */}
            <form onSubmit={onSubmit} className="max-w-2xl mx-auto">
                <div className="grid grid-cols-auto gap-6 mt-10 mb-8">
                    <input
                        type="text"
                        name="name"
                        placeholder="Enter Your Name"
                        required
                        className="flex-1 p-3 outline-none border-[0.5px] border-gray-400 rounded-md bg-white"
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter Your Email"
                        required
                        className="flex-1 p-3 outline-none border-[0.5px] border-gray-400 rounded-md bg-white"
                    />
                </div>

                <textarea
                    rows={6}
                    name="message"
                    placeholder="Enter your message"
                    required
                    className="w-full p-4 outline-none border-[0.5px] border-gray-400 rounded-md bg-white"
                ></textarea>

                <button
                    type="submit"
                    className="py-3 px-8 w-max flex items-center justify-between gap-2 
                                    bg-black/80 text-white rounded-full mx-auto hover:bg-black duration-500"
                >
                    Submit
                    <Image src={assets.right_arrow_bold} alt="right_arrow" className="w-4" />
                </button>
            </form>

            <p className="mt-4 text-center">{result}</p>
        </div>
    );
};

export default ContactMe;
