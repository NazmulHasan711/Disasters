

import React from 'react'
import Container from '../../Utility/Container'
import { NavLink } from 'react-router-dom'


function MiniDevice() {
    return (
    <>
    <Container className="flex justify-between w-full h-svh">

        


        <div className='flex flex-col w-full mx-auto place-items-center text-[#71717A] gap-5 text-2xl'>
            <NavLink to="/">Dashboard </NavLink>
            <NavLink to="/Incidents">Incidents</NavLink>
            <NavLink to="/Finished">Locations </NavLink>
            <NavLink to="c">Activities </NavLink>
            <NavLink to="x">Documents </NavLink>
            <NavLink to="s">Cypher AI </NavLink>


            {/* <a href="#">home</a>
            <a href="#">home</a>
            <a href="#">home</a>
            <a href="#">home</a> */}
        </div>

        {/* <button onClick={togol}>
            <h1 >&times;</h1>
        </button> */}
    </Container>
    </>
    )
}

export default MiniDevice