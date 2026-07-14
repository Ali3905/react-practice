import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import JobDetails from './Pages/JobDetails'


const App = () => {
 return (
  <Routes>
    <Route path='/' element={<Home />} />
    <Route path='/about' element={<About />} />
    <Route path='/jobDetails/:id' element={<JobDetails />} />

    <Route path='*' element={<div>404 Not Found</div>} />    
  </Routes>
)
}

export default App