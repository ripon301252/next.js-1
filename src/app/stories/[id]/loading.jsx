import Link from 'next/link';
import React from 'react';

const Loading = () => {
    return (
        <div className='min-h-screen flex justify-center items-center text-5xl'>
           <h2>L</h2>
           <span className='animate-spin'>🎯</span>
           <h2>ADING</h2>
           <h2>Stories</h2> 
        </div>
    );
};

export default Loading;