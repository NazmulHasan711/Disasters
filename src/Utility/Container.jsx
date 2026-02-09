

import React from 'react'
import { cn } from './MakeComponent'

function Container({children , className}) {
    return (
    <>
    <div className={cn("px-5 sm:px-10 md:px-16 py-4 sm:py-6 overflow-x-hidden", className)}>
        {children}
    </div>
    </>
    )
}

export default Container