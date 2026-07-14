import { BrainCog, CircleDollarSign } from 'lucide-react'
import React from 'react'

const JobCard = ({ job }) => {
  return (
    <div className='border border-gray-400 rounded-md flex flex-col items-start gap-2 px-[20px] py-[10px] basis-[40%] flex-grow'>
        <h3 className='font-bold text-[28px]'>{job?.title}</h3>
        <div className='flex items-center gap-2 text-[16px]'>
            <p className="bg-blue-500 px-[15px] py-[7px] rounded-full text-white">
                New
            </p>
            <p className='text-gray-400'>Posted - {job?.publication_date}</p>
        </div>
        <div className='flex gap-10 '>
            <span className="flex gap-2 items-center">
                <CircleDollarSign />
                <span>
                    <p>{job?.salary ? job.salary : "Not Available"}</p>
                    <p>Fixed Price</p>
                </span>
            </span>
            <span className="flex gap-2 items-center">
                <BrainCog />
                <span>
                    <p>{job?.category}</p>
                    <p>Category</p>
                </span>
            </span>

        </div>

        {/* <p dangerouslySetInnerHTML={{__html: job?.description}}></p> */}
        <ul className="flex flex-row gap-2 flex-wrap">
            {job?.tags.map((tag)=>{
                return <li className='bg-green-100 rounded-full max-w-fit px-[15px] py-[7px]'>{tag}</li>
            })}
        </ul>
        <button className='bg-green-800 text-white px-[10px] py-[5px] rounded-md text-[18px]'>See More</button>
    </div>
  )
}

export default JobCard