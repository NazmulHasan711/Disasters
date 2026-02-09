

import React from 'react'
import Container from '../../Utility/Container'
import Button from '../../Utility/Button'


function ScendNavbar({text,btn ,go,text2}) {
    return (
    <>
    <Container className=" md:flex items-center justify-between bg-[#E4E4E780]">
        
    <div>
            <p className='text-[#71717A]'>{text2}</p>
            <h1 className='text-2xl font-bold '>{text}</h1>
    </div>

    <div className='sm:flex items-center gap-4 '>
            
        <input type="text" className="border border-gray-300 rounded-md px-4 py-2 w-40 mt-4 " placeholder="Search..."  />

        <input type="text" className='border border-gray-300 rounded-md px-4 py-2 w-40 mt-4' placeholder='Sort By: Date modified' />


            <Button go={go}  className="mt-4">{btn}</Button>

    </div>

    </Container>
    </>
    )
}

export default ScendNavbar;