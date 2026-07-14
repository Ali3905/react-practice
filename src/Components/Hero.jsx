import React from 'react'

const Hero = () => {
  return (
    <div className='flex items-center flex-col gap-2'>
        <h1 className='font-bold text-[56px] '>Find the best IT Professional Jobs</h1>
        <p className='font-semibold text-[28px] leading-[20px] mt-[5px]'>Professionals on upwork rate clients high</p>
        <p className="text-gray-400 text-[16px]">On Average from 2M Reviews</p>
        <button className='bg-green-800 text-white px-[10px] py-[5px] rounded-md text-[18px]'>Find Work</button>
    </div>
  )
}

export default Hero