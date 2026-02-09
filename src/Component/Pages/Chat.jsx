


import React from 'react'
import Container from '../../Utility/Container'
import Icon from '/icon.svg'
import Button from '../../Utility/Button'

function Chat({TogolChat}) {
  return (
    <>
    <Container className=" place-items-end top-70 right-5 absolute px-4 py-2">
      <div className='md:w-80 w-50 mr-5 mb-5 overflow-hidden bg-[#F4F4F5] rounded-lg'>

        <div className='bg-primary w-full px-4 py-2 text-white '>
          <h1 className='text-2xl'>Chat with Cypher</h1>
        </div>

        <div className='h-80'>
          <p className='px-4 py-2 bg-gray-300 text-right w-fit rounded-2xl mt-2'>Hello! How can I assist you today?</p>
          <p className='px-4 py-2 bg-gray-300 text-left justify-end w-fit rounded-2xl mt-2'>I have a question about the incident report.</p>
          <p className='px-4 py-2'>Sure! What specific information are you looking for?</p>
        </div>
          {/* icon section */}

          <input type="text" placeholder='Type Your messige 'className='px-4 py-2 rounded-xl border-[1px] border-[#F26922] w-full' />

          <div className='flex justify-between gap-5 px-4 py-2 '>
            <img src={Icon} alt="Cypher Icon" className="" />
            <Button>Send</Button>
          </div>

      </div>

      {/* button */}

      <div>
        <button onClick={TogolChat} className='text-5xl font-bold w-10'> &times;</button>
      </div>
    </Container>
    </>
  )
}

export default Chat