

import React from 'react'
import Container from '../../Utility/Container'
import ThredNavbar from './ThredNavbar'
import MenyCard from "/manyCard.svg"

function NewIncident() {
    return (
    <>
    <ThredNavbar btn1="/NewIncident" btn2="/IncidentTitle"/>

    <Container>
    <div className='place-items-center'>
        <h1 className='font-bold text-xl md:text-2xl mb-10'>Which of these best describes the incident?</h1>
        <img src={MenyCard} alt="" />
    </div>
    
    </Container>
    </>
    )
}

export default NewIncident;