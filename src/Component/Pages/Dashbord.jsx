

import React, { useState } from 'react'
import Card1 from "/card1.svg"
import Card2 from "/card2.svg"
import Card3 from "/card3.svg"
import Card4 from "/card4.svg"
import Card5 from "/card5.svg"
import Card6 from "/card6.svg"
import Container from '../../Utility/Container'
import Chat from '../Pages/Chat'
import ScendNavbar from './ScendNavbar'

function Dashbord() {

    const Cards = [
        {
            Img :Card1,
            heding : "Whitechapel Rd.",
            text: "Tulare County,  Los Angles, CA 23415",
            Dolar : "$1,456,654.00",
        },
        {
            Img :Card2,
            heding : "Whitechapel Rd.",
            text: "Tulare County,  Los Angles, CA 23415",
            Dolar : "$1,456,654.00",
        },
        {
            Img :Card3,
            heding : "Tulare County",
            text: "Tulare County,  Los Angles, CA 23415",
            Dolar : "$1,456,654.00",
        },
        {
            Img :Card4,
            heding : "Whitechapel Rd.",
            text: "Tulare County,  Los Angles, CA 23415",
            Dolar : "$1,456,654.00",
        },
        {
            Img :Card5,
            heding : "Whitechapel Rd.",
            text: "Tulare County,  Los Angles, CA 23415",
            Dolar : "$1,456,654.00",
        },
        {
            Img :Card6,
            heding : "Whitechapel Rd.",
            text: "Tulare County,  Los Angles, CA 23415",
            Dolar : "$1,456,654.00",
        },
    ]

    const [Chats , SetChat] =useState(false)

    const TogolChat = ()=>SetChat((pre)=>!pre)

    return (
    <>
    
    
    <Container className="my-10 ">

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 place-items-center'>
        {Cards.map((item , i)=>(
            <div key={i} className=' items-center justify-center hover:transition-all hover:duration-300 hover:scale-105 hover:shadow-2xs delay-100 '>
                <img src={item.Img} alt="" />
                <h1 className='font-bold text-sm mt-2'>{item.heding}</h1>
                <p className='text-sm text-[#71717A] mt-1'>{item.text}</p>
                <h2 className='text-sm font-bold mt-1 '>{item.Dolar}</h2>
            </div>
        ))}
    </div>

    <button onClick={TogolChat} className='fixed bottom-10 right-10 '>
        <div className=' bg-primary px-4 py-2 w-16 h-16 rounded-full'>
        <h1 className='text-4xl text-white'>C</h1>
    </div>

    </button>
    </Container>

    {Chats&&<Chat TogolChat={TogolChat} />}


    
    </>
  )
}

export default Dashbord