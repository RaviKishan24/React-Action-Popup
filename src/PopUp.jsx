import React from 'react'
import { X, TriangleAlert } from 'lucide-react'

function PopUp(props) {

  return (
    <div className='fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4'>

      <div className='w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300'>

        <div className='flex items-center justify-between px-6 py-5 border-b border-gray-200'>

          <div className='flex items-center gap-3'>
            <div className='bg-red-100 p-3 rounded-full'>
              <TriangleAlert className='text-red-500' size={24} />
            </div>

            <div>
              <h1 className='text-2xl font-bold text-gray-800'>
                {props.option}
              </h1>
              <p className='text-sm text-gray-500'>
                Confirmation Required
              </p>
            </div>
          </div>

          <button
            className='bg-gray-100 hover:bg-gray-200 p-2 rounded-full transition-all duration-200 cursor-pointer'
            onClick={props.close}
          >
            <X size={20} />
          </button>

        </div>

        <div className='px-6 py-8'>
          <p className='text-lg text-gray-700 text-center leading-relaxed'>
            Are you sure you want to
            <span className='font-bold text-red-500'>
              {' '}{props.option}
            </span>
            {' '}this item?
          </p>
        </div>

        <div className='bg-gray-50 px-6 py-5 flex justify-center gap-4'>

          <button
            className='px-6 py-3 rounded-xl bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold transition-all duration-300 cursor-pointer'
            onClick={props.close}
          >
            Cancel
          </button>

          <button
            className='px-6 py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold shadow-md transition-all duration-300 hover:scale-105 cursor-pointer'
          >
            Yes, {props.option}
          </button>

        </div>

      </div>

    </div>
  )
}

export default PopUp;