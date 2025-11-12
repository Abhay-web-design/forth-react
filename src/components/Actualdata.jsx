import React from 'react'
import Card from './Card'
import {Link} from 'react-router-dom'

const Actualdata = (props) => {
  let carddata =  props.props.arrdata;
  return (
    <div>
          <h1 className='uppercase text-5xl font-medium '> my notes</h1>
        <div className='w-full  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-10 p-5 rounded-xl bg-gray-100'>
        <Link to='/form' className='w-35 h-35 uppercase text-lg font-bold p-4 rounded-lg border-2 text-center border-dashed border-gray-400'> <i className="ri-edit-2-fill text-3xl"></i> <br /> new note </Link>
        {
          carddata.map(function(elem , idx){
             return (<Card key={idx} num={idx} title = {elem.Title} info={elem.Info} />)
          })
        }
        </div>
    </div>
  )
}

export default Actualdata