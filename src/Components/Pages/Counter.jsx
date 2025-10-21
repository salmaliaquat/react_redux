import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment } from '../app/Features/CounterSlice'

const Counter = () => {
  const data = useSelector(state => state.Count)

  const dispatch = useDispatch()

  console.log(data)

  return (
    <div className='flex justify-center items-center gap-5 mt-12'>
      <button onClick={()=>dispatch(decrement())} className='px-6 py-2 bg-black rounded text-white cursor-pointer'>
        Decrement
      </button>
      <h1 className='text-5xl font-semibold text-blue-700'>{data}</h1>
      <button onClick={()=>dispatch(increment())} className='px-6 py-2 bg-black rounded text-white cursor-pointer'>
        Increment
      </button>
    </div>
  )
}

export default Counter
