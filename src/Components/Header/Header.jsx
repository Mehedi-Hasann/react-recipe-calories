import React from 'react';

const Header = () => {
    return (
        <div className='my-12'>
            <div className="bg-[url(./image/banner.png)] rounded-2xl bg-no-repeat bg-cover bg-center  h-screen w-fu py-25  text-white flex-col justify-center flex items-center gap-y-5">
                <h1 className='font-bold text-5xl text-center'>Discover an exceptional cooking <br /> class tailored for you!</h1>
                <p className='text-center'>Learn and Master Basic Programming, Data Structures, Algorithm, OOP, Database and solve 500+ coding <br /> problems to become an exceptionally well world-class Programmer.</p>
                <div className='flex gap-x-8'>
                    <button className='btn btn-lg rounded-4xl text-black bg-[#0BE58A] font-bold'>Explore Now</button>
                    <button className='btn btn-lg rounded-4xl bg-white/10 text-white font-bold'>Our Feedback</button>
                </div>
            </div>
        </div>
    );
};

export default Header;