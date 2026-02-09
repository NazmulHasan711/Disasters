

import React from 'react'
import Container from '../../Utility/Container'
import x from "/x.svg"
import line2 from "/line2.svg"
import Button from '../../Utility/Button'

function ThredNavbar({btn1 ,btn2}) {
    return (
    <>
    <Container className="bg-[#E4E4E780] px-4 ">
        <div className='sm:flex justify-between items-center '>
            
            <div className='flex gap-2'>
                <img src={x} alt="" className='w-8 h-8 my-auto' />

                <div >
                    <p className='scend'>Home - Incidents - New Incident</p>
                    <h1 className='text-2xl font-bold '>New Incident</h1>
                </div>
            </div>

                <img src={line2} alt="" className='mt-5 w-[50%]'/>

            <div className='flex gap-3 mt-5 '>
                <Button go={btn1} className="bg-[#fafafa] text-black">Back</Button>
                
                <Button go={btn2}>Next Step</Button>
            </div>
        </div>

    </Container>
    </>
    )
}

export default ThredNavbar;