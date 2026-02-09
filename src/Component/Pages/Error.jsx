

import React from 'react'
import Container from '../../Utility/Container'
import Button from '../../Utility/Button'

function Error() {
    return (
    <>
    <Container>
        <div className='place-items-center '>
            <h1 className='text-6xl font-bold mt-20'>Page Not Found </h1>
            <h1 className='text-6xl font-bold '>404</h1>

        </div>

        <div className='mt-5 flex justify-center'>
            <Button go="/">Back Home</Button>
        </div>
    </Container>
    </>
    )
}

export default Error