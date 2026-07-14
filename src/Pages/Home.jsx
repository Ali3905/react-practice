import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../Components/Navbar'
import Hero from '../Components/Hero'
import JobCard from '../Components/JobCard'
import axios from 'axios'

const Home = () => {
    const [jobs, setJobs] = useState([])
    const [isLoading, setIsLoading] = useState(false)

    useEffect(() => {
        const fetchJobs = async () => {
            setIsLoading(true)
            try {
                const res = await axios({
                    method: "GET",
                    url: "https://remotive.com/api/remote-jobs",
                })

                setJobs(res.data.jobs)
            } catch (error) {
                alert("Could not fetch jobs")
            }
            setIsLoading(false)
        }

        fetchJobs()
    }, [])

    return (
        <div>
            <Navbar />
            <Hero />

            <div className="flex flex-wrap gap-20 px-[30px] mt-[20px]">
                {
                    jobs.map((job) => {
                        return <JobCard job={job} />
                    })
                }
            </div>

        </div>
    )
}

export default Home