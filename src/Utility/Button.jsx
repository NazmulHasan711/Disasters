
import React from 'react'
import { cn } from './MakeComponent'
import { useNavigate } from 'react-router-dom'

function Button({children,go, className}) {

    const navigation = useNavigate()

    return (
        <button onClick={()=>navigation(go)} className={cn("bg-[#F26922] text-white rounded-md px-4 py-2 hover:transition-all hover:duration-300 hover:scale-105 hover:shadow-2xs delay-100 ",className)}>{children}</button>
    )
}
export default Button