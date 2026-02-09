
import React from 'react'
import Container from '../../Utility/Container'
import Dashbord from './Dashbord'
import ScendNavbar from './ScendNavbar';
import line from "/line.svg"
import card7 from "/card7.svg"
import card8 from "/card8.svg"
import card9 from "/card9.svg"
import Button from '../../Utility/Button';
import { NavLink } from 'react-router-dom';

function GetStart() {

    const cards =[
        {
            Img : card7,
            heding:" What type of incident?",
            text: "Choose the category that best describes the incident."
        },
        {
            Img : card8,
            heding:" Tell us about the incident?",
            text: "Let’s connect the dots and see where to start."
        },
        {
            Img : card9,
            heding:" Where did the incident occur?",
            text: "Lorem ipsum dolar sit general sac mascho werho"
        },
    ]

    return (
    <Container>
        <div className='mt-10 place-items-center'>
            <h1 className='text-3xl font-bold '>Let’s get started</h1>

            <p className='text-xl text-[#71717A] md:w-200 text-center mt-5'>Lorem ipsum dolar sit general sac mascho werhoLorem ipsum dolar sit general sac mascho werhoLorem ipsum dolar sit gene</p>

            <img src={line} alt="" className='mt-10' />
        </div>


        <div className='md:flex justify-center items-center gap-10 mt-10 place-items-center '>
            {cards.map((item, i)=>(
                <div key={i} className='w-80 md:w-50 h-60 bg-[#F4F4F5] rounded-2xl px-4 py-2 mb-5 hover:transition-all hover:duration-300 hover:scale-105 hover:shadow-2xs delay-100 '>
                    
                    <img src={item.Img} alt="logo" className='w-15 h-15 mb-10' />
                    <h1 className=' font-bold '>{item.heding}</h1>
                    <p className='text-sm text-[#71717A]'>{item.text}</p>
                </div>
            ))}
        </div>

                <div className='flex justify-center items-center mt-5'>
                    <NavLink to="/GetStart">
                        <Button>Get started</Button>
                    </NavLink>
                </div>

    </Container>
    )
}

export default GetStart;