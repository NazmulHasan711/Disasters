

import React, { useState } from 'react'
import Container from '../../Utility/Container'
import Logo from '/logo.svg'
import {NavLink} from "react-router-dom"
import Bel from '/bel.svg'
import Face from '/face.svg'
import MiniDevice from './MiniDevice'



function Navbar() {


    const [Menu , SetMenu ]= useState(false)

    const togol = ()=>(
        SetMenu((pre)=>!pre)
    )

    return (
    <>
    <Container className={"flex items-center justify-between shadow-2xs shadow-gray-200 bg-[#E4E4E780]"}>
        {/* nav section  */}
        <div className='flex justify-start'>
            <img src={Logo} alt="Logo" className=''/>
        </div>

        <div className='hidden md:flex justify-center gap-3 text-[#71717A]'>
            <NavLink to="/">Dashboard </NavLink>
            <NavLink to="/Incidents">Incidents</NavLink>
            <NavLink to="/Finished">Locations </NavLink>
            <NavLink to="c">Activities </NavLink>
            <NavLink to="x">Documents </NavLink>
            <NavLink to="s">Cypher AI </NavLink>
        </div>


            <div className='hidden md:flex gap-5 justify-end'>
                <div>
                <img src={Bel} alt="Bell Icon" className='w-6 h-6'/>
            </div>
            <div>
                <img src={Face} alt="Face Icon" className='w-6 h-6'/>
            </div>

            <div>
                <h1 className='font-semibold text-[#71717A] '>Nazmul Hasan</h1>
                <p className='text-sm text-[#71717A]'>nazmulhasan9641@gmail.com</p>
            </div>
            </div>


            <div className='flex sm:hidden'>
        <button onClick={togol} className='flex flex-col gap-1 text-2xl'>
                <div className='w-5 h-0.5 bg-primary'></div>
                <div className='w-5 h-0.5 bg-primary'></div>
                <div className='w-5 h-0.5 bg-primary'></div>
            </button>
    </div>

    </Container>

    {Menu&&<MiniDevice togol={togol}/>}
    </>
    )
}

export default Navbar