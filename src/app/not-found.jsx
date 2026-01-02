import Link from 'next/link';
import React from 'react';

const NotFound404 = () => {
    return (
        <div className='min-h-screen flex justify-center items-center flex-col'>
            <h2 className='text-9xl font-bold text-amber-300'>404</h2>
            <h2 className='my-5 text-2xl'>Your page not found</h2>
            <Link href={`/`} className='bg-amber-600 py-2 px-4 rounded'>Go to Home</Link>
        </div>
    );
};

export default NotFound404;