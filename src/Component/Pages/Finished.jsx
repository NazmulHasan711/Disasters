

import React from 'react'
import Container from '../../Utility/Container'
import ScendNavbar from "./ScendNavbar"
import locations from "/location.svg"
import dot from "/3dot.svg"
import card10 from "/card10.svg"
import card11 from "/card11.svg"
import map2 from "/map2.svg"

function Finished() {

const Cards =[
    {
        img: card10, 
        head : "Whitechapel Rd.",
        text: "Tulare County,  Los Angles, CA 23415",
        dolar : "$1,456,654.00",
    },
    {
        img: card11, 
        head : "Whitechapel Rd.",
        text: "Tulare County,  Los Angles, CA 23415",
        dolar : "$1,456,654.00",
    },
    {
        img: card10, 
        head : "Whitechapel Rd.",
        text: "Tulare County,  Los Angles, CA 23415",
        dolar : "$1,456,654.00",
    },
    {
        img: card11, 
        head : "Whitechapel Rd.",
        text: "Tulare County,  Los Angles, CA 23415",
        dolar : "$1,456,654.00",
    },
]



    return (
    <>
    <ScendNavbar text='DR-4699 March 2023 Severe Storms' text2='Incidents - DR-4699 March 2023 Severe Storms' btn='+ New Location'/>

    <Container>
        {/* parent div */}

        <div className='grid grid-cols-1 sm:grid-cols-2 gap-10'>

            {/* left side */}

            <div>

                <div className='flex gap-3'>
                    <img src={locations} alt="logo" className='bg-[#F4F4F5] px-2 py-1 w-10 h-10 rounded-full my-auto'/>
                    <div>
                        <p className='scend'>Location</p>
                    <h1 className='font-bold text-md md:text-lg'>Tulare County,  Los Angles, CA 23415</h1>
                    </div>
                </div>


                <div className='flex gap-3 mt-10'>
                    <img src={dot} alt="logo" className='bg-[#F4F4F5] px-2 py-1 w-10 h-10 rounded-full my-auto'/>
                    <div>
                        <p className='scend'>Approx. Cost:</p>
                    <h1 className='font-bold text-md md:text-lg'>$60,607,456.00</h1>
                    </div>
                </div>



                <div className='mt-10 py-10 border-t-1 border-[#71717A] border-b-1 border-[#71717A]'>
                    <h1 className='font-bold text-md md:text-lg mb-2'>Description</h1>

                    <p className='scend '>Lorem ipsum dolar sit general sac mascho werhoLorem ipsum dolar sit general sac mascho werhoLorem ipsum dolar sit general sac mascho werhoLorem ipsum dolar sit general sac mascho werhoLorem ipsum dolar sit general sac mascho werhoLorem ipsum dolar sit general sac mascho werho</p>
                </div>

                        {/* card section */}
                    <h4 className='text-md font-bold'>Location</h4>

                    <div className='grid grid-cols-2 md:grid-cols-3 place-items-center gap-3'>
                        
                        {Cards.map((item , i)=>(
                            <div key={i} className='hover:transition-all hover:duration-300 hover:scale-105 hover:shadow-2xs delay-200 '>

                                <img src={item.img} alt="img" />
                                <h3 className='font-bold'>{item.head}</h3>
                                <p className='scend m-1 text-[13px]'>{item.text}</p>
                                <h5 className='font-bold'>{item.dolar}</h5>
                            </div>
                        ))}
                    </div>


                    {/* 2nd card section */}
                        <div className='flex justify-between mt-10'>
                        <h1 className='font-bold text-md'>Activities</h1>
                        <p className='scend'>See all</p>
                        </div>

                    
                    <div>
                        {Cards.map((item, i)=>(
                            <div key={i} className='flex bg-[#F4F4F5] mb-7 px-4 py-2 rounded-lg gap-6 hover:transition-all hover:duration-300 hover:scale-105 hover:shadow-2xs delay-100 '>

                                <img src={item.img} alt="" className='w-20 h-20'/>
                                <div>
                                    <h3 className='font-bold'>{item.head}</h3>
                                <p className='scend m-1'>{item.text}</p>
                                <h5 className='font-bold'>{item.dolar}</h5>
                                </div>
                            </div>
                        ))}
                    </div>
            </div>

            {/* right side */}
            <div >
                <p className='scend m-2'>Incident Map</p>
                    <img src={map2} alt="map" className='' />
                    <p className='scend m-2'>Start 19.1232, -118.233     End 19.3245, -119.2323</p>
            </div>

        </div>

    </Container>
    </>
    )
}

export default Finished