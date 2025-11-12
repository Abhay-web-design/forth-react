import React from 'react'

const Navbar = () => {
  return (
    <div className='w-full px-4 py-2  flex items-center justify-between '>
        <img className='w-20 h-20 object-cover' src='https://img.freepik.com/free-vector/vector-notebook-silhouette-design_779267-1820.jpg?semt=ais_hybrid&w=740&q=80'alt='logo'></img>
        <h2 className='uppercase text-3xl font-bold'>my notes</h2>
        <div>
          <i className="ri-search-line px-4 py-2.5 text-xl text-gray-500 rounded-lg  rounded-r-none bg-gray-300 "></i>
        <input className='px-2 py-2 w-60 rounded-lg focus:outline-none bg-gray-300 rounded-l-none' type='text' placeholder='Search Your Notes'/>
        </div>

    </div>
  )
}

export default Navbar