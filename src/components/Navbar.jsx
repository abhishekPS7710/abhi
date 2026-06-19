import React from 'react'


const Navbar = () => {
  return (
    <div>
      <nav className='bg-blue-500 text-white p-4 flex justify-between '>
        <h1 className='text-2xl font-bold'>employee</h1>
        <div className='flex gap-6'>
            <a href="/">view</a>
            <a href="/a">add</a>
        </div>
      </nav>
    </div>
  )
}


export default Navbar
