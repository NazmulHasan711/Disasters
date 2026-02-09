

import React from 'react'
import Dashbord from "../Pages/Dashbord"
import { NavLink } from 'react-router-dom'
import ScendNavbar from './ScendNavbar'
import Button from '../../Utility/Button'



function Incidents() {
    return (
    <>
        <ScendNavbar btn = "+ New Incident" text ="Incidents"text2="Welcome back" go="/NewIncident"/>

            
        <Dashbord/>
        
    </>
    )
}

export default Incidents