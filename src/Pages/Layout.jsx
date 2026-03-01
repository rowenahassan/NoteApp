import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../Components/Navbar/Navbar'

export default function Layout() {
  return (
    <>
    <Navbar />
      <main className='min-h-screen pt-20 p-4 bg-linear-to-b from-[#071021] to-[#081428]'>
        <Outlet />
      </main>
    </>
  )
}
