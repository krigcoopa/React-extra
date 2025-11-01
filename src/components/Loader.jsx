import React from 'react'

const Loader = () => {
  return (
    <div className='flex justify-center flex-row gap-2'>
        <div className='w-4 h-4 border border-black rounded-full bg-amber-600 animate-bounce'></div>
        <div className='w-4 h-4 border border-black rounded-full bg-amber-600 animate-bounce [animation-delay:-.3s]'></div>
        <div className='w-4 h-4 border border-black rounded-full bg-amber-600 animate-bounce [animation-delay:-.5s]'></div>
    </div>
  )
}

export default Loader