
const Card = (props) => {
const lightColors = [
  "bg-red-200",
  "bg-pink-200",
  "bg-yellow-200",
  "bg-green-200",
  "bg-blue-200",
  "bg-indigo-200",
  "bg-purple-200",
  "bg-amber-300",
  "bg-lime-200",
  "bg-cyan-200",
];
function bgcolor(){
  return lightColors[Math.floor(Math.random()*10)]
}

  return (
    <div id='text' className={`md:w-70 md:h-90 ${bgcolor()} rounded-2xl py-4 px-5 overflow-y-scroll`} >
        <div className='flex items-center justify-between border-b-2 border-gray-400'>
      <h3 className='  text-xl font-medium p-2  text-gray-700'>{props.title}</h3>
          
        </div>
        <p className='mt-1 p-2 text-sm text-gray-500 leading-6'>
            {props.info}
        </p>
    </div>
  )
}
  
export default Card