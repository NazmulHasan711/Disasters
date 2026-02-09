

import React from 'react'
import Container from '../../Utility/Container'
import ThredNavbar from './ThredNavbar'
import map from "/map.svg"

function IncidentMap() {
    return (
    <>
    <ThredNavbar btn1="/IncidentTitle" btn2="/Finished"/>

    <Container>
        <div className='w-[70%] mx-auto justify-center items-center'>
            <h1 className='text-xl md:text-2xl font-bold m-2'>Where’s the incident?</h1>

            <p className='scend mb-4 w-[70%]'>Enter a GPS, address. or pin point on the map. Try to be as accurate as possible, or click:Jurisdiction Wide</p>

            <img src={map} alt="" />
        </div>
    </Container>
    </>
    )
}

export default IncidentMap