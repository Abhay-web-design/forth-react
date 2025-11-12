import Actualdata from './Actualdata';
import Form from './Form';
import {Routes,Route} from 'react-router-dom'
const Center = (props) => {
  
    


  return (
    <div className='w-full h-screen px-15  py-8'>
      <Routes>
        <Route path='/' element={<Actualdata props={props} />}  />
        <Route path='/form' element={<Form props ={props}/>} />
      </Routes>

    </div>
  )
}

export default Center