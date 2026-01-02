"use client"
import { useRouter } from 'next/navigation';
import React from 'react';

const Banner = () => {
    const router = useRouter();
    const handleBtn = () =>{
        // alert('Button')
        const password = prompt('Enter your password')
        if(password === '1234'){
            console.log(router)
            router.push('/dashboard')
        }
    }

    return (
        <div className='text-center space-y-5 bg-linear-150 to-sky-400 from-sky-400 text-black p-10'>
            <h1 className='text-5xl font-bold'>Welcome to Dev-Story</h1>
            <button onClick={handleBtn} className='px-4 py-2 bg-purple-500 text-white rounded cursor-pointer hover:bg-black duration-200'>Share-story</button>
        </div>
    );
};

export default Banner;



