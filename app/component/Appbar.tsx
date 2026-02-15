"use client"
import { signIn, signOut, useSession } from 'next-auth/react'
import React from 'react'

const Appbar = () => {
    const session = useSession()
  return (
    <>
    <div className='flex w-[100vw] justify-between px-6'>
        <div>logo</div>
        <div className='flex gap-3'>
        <div className='border-2 border-red-600 p-2 cursor-pointer' onClick={()=>signIn()}>Login</div>
        <div className='border-2 border-red-600 p-2 cursor-pointer' onClick={()=>signOut()}>Logout</div>
        </div>
    </div>
    {JSON.stringify(session)}
    </>
  )
}

export default Appbar