
import React from 'react'
import Navbar from './Pages/Navbar';
import ScendNavbar from './Pages/ScendNavbar';
import Dashbord from './Pages/Dashbord';
import ChatBox from './Pages/Chat';
import { Routes, Route} from "react-router-dom";
import Incidents from './Pages/Incidents';

function Parent() {
    return (
    <>
    
    <ScendNavbar btn="Cypher AI" text="Dashboard" text2="Welcome back"/>
    <Dashbord/>
    
    </>
    )
}

export default Parent;