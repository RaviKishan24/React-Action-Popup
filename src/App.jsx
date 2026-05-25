import React, { useState } from 'react'
import PopUp from './PopUp';
import { Trash2, Pencil } from 'lucide-react';

function App() {

  const [option, setOption] = useState();
  const [showPopUp, setShowPopUp] = useState(false);
  const [ShowButton, SetShowButton] = useState(true);

  const handleOption = (optionValue) => {
    setOption(optionValue)
    setShowPopUp(true);
    SetShowButton(false);
  };

  function close() {
    SetShowButton(true);
    setShowPopUp(false);
  }

  return (
    <div className='min-h-screen bg-gradient-to-br  to-slate-800 flex items-center justify-center px-4'>

      {
        ShowButton && (
          <div className='bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl rounded-3xl p-8 flex gap-6'>

            <button
              className='group flex items-center gap-3 bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-4 rounded-2xl transition-all duration-300 hover:scale-105 shadow-lg cursor-pointer'
              onClick={() => handleOption("Delete")}
            >
              <Trash2 size={22} className='group-hover:rotate-12 transition-all duration-300' />
              Delete
            </button>

            <button
              className='group flex items-center gap-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-6 py-4 rounded-2xl transition-all duration-300 hover:scale-105 shadow-lg cursor-pointer'
              onClick={() => handleOption("Edit")}
            >
              <Pencil size={22} className='group-hover:-rotate-12 transition-all duration-300' />
              Edit
            </button>

          </div>
        )
      }

      {
        showPopUp && (
          <PopUp option={option} close={close} />
        )
      }

    </div>
  )
}

export default App;

