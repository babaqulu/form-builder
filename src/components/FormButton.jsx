import React from 'react'

function FormButton({icon,formType,formDesc,onClick}) {
  return (
    <button onClick={onClick} className='cursor-pointer flex items-center gap-4 p-3 text-left border border-gray-100 rounded-xl hover:border-blue-500/20 hover:bg-blue-50/50 hover:shadow-sm transition-all group'>
      <div className='bg-gray-50 p-2.5 rounded-lg group-hover:bg-white group-hover:shadow-sm transition-all'>{icon}</div>
      <div>
        <h3 className='block text-sm font-medium text-gray-700 group-hover:text-gray-900'>{formType}</h3>
        <p className='block text-[10px] text-gray-400 mt-0.5'>{formDesc}</p>
      </div>
    </button>
  )
}

export default FormButton
