import React, { useState } from 'react'
import {Link} from 'react-router-dom'

const Form = (props) => {
  const [title, setTitle] = useState('');
  const [info, setInfo] = useState('');
  
 
function submit(e){
e.preventDefault()
  const data ={Title : title, Info : info}
  if(title =='' || info ==''){
    alert("Enter the detail first 💀💀");
  }
  else{
    props.props.setArrdata((prev) => [...prev, data]);
  }
  setTitle('')
  setInfo('')
}
function inputchange(e){
setTitle(e.target.value);
}
function Infochange(e){
   setInfo(e.target.value);
}

  return (
    <div>
          <div className='w-full mt-10 p-5 rounded-xl bg-gray-100'>
          <form onSubmit={submit} className='flex flex-col' >
            <label className='text-4xl font-bold'>Title</label>
            <input onChange={inputchange} className='md:w-1/2 p-3 rounded-lg  mt-5 focus:outline-0 focus:shadow-2xl shadow-black bg-gray-200 text-xl font-medium' type="text" placeholder='Enter the title?' value={title} />
            <label className='text-4xl font-bold mt-5 mb-5'>Info</label>
            <textarea 
             onChange={Infochange}
            value={info}
            placeholder='Enter the description....'
             id='text' className='md:w-1/2 h-45 p-4 text-xl font-light rounded-lg focus:outline-0 focus:shadow-2xl shadow-black bg-gray-200 overflow-y-scroll'></textarea>
            <div className=' mt-5 flex items-center justify-center gap-15'>
               <Link to='/' className='mt-5 px-6 py-3 bg-gray-950  w-20 h-12 rounded-lg text-white active:scale-95'>Back</Link>
               <button className='mt-5 px-5 py-3 bg-gray-950  w-25 h-12 rounded-lg text-white active:scale-95'>Submit</button>
               </div>
          </form>
        </div>
    </div>
  )
}

export default Form