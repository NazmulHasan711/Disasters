

import React from 'react'
import Container from '../../Utility/Container'
import ThredNavbar from './ThredNavbar'

function IncidentTitle() {
    return (
    <>
    <ThredNavbar btn1="/GetStart" btn2="/IncidentMap"/>

    <Container>
        <div className='w-[60%] mx-auto items-center'> 
            <h1 className='text-xl md:text-2xl font-bold mb-3 '>Let’s give the incident a title?</h1>

            <p className='scend mb-5'>Make a title that will easily identify the incidents</p>

            <input type="text" placeholder='Add title here' className='w-full bg-[#F4F4F5] h-13 px-6 py-3 rounded-md' />

            <h1 className='text-xl md:text-2xl font-bold mb-3 mt-10'>Describe what happened during the incident?</h1>

            <p className='scend mb-5'>Share some information about the incident. The when, where, how. </p>

            <input type="text" placeholder='Type Hear' className='bg-[#F4F4F5] w-full h-30 px-6 py-3 rounded-md'/>
        </div>
    </Container>
    </>
    )
}

export default IncidentTitle;