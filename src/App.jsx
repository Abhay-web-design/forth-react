import React, { useState } from 'react'
import Navbar from './components/Navbar'
import 'remixicon/fonts/remixicon.css'
import Center from './components/Center'


const App = () => {
const [arrdata, setArrdata] = useState([]);


  return (
    <div className='w-full h-screen bg-white' >
      <Navbar />
      <Center arrdata={arrdata} setArrdata={setArrdata}/>
    </div>
  )
}

export default App