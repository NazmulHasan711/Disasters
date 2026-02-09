
import './App.css'
import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Parent from './Component/Parent'
import Incidents from './Component/Pages/Incidents'
import Dashbord from './Component/Pages/Dashbord'
import Navbar from "./Component/Pages/Navbar"
import GetStart from './Component/Pages/GetStart'
import Error from './Component/Pages/Error'
import NewIncident from "./Component/Pages/NewIncident"
import IncidentTitle from "./Component/Pages/IncidentTitle"
import IncidentMap from "./Component/Pages/IncidentMap"
import Finished from './Component/Pages/Finished'




function App() {

  return (
    <>
    <Navbar/>
    <Routes>
      
      <Route path='/' element={<Parent/>}/>
      <Route path='/Incidents' element= {<Incidents/>}/>
      <Route path='/NewIncident' element={<GetStart/>}/>
      <Route path='/GetStart' element={<NewIncident/>}/>
      <Route path='/IncidentTitle' element={<IncidentTitle/>}/>
      <Route path='/IncidentMap' element={<IncidentMap/>}/>
      <Route path='/Finished' element={<Finished/>}/>

      <Route path='/*' element ={<Error/>}/>

    </Routes>
    </>
  )
}

export default App
