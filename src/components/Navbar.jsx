import React from 'react'
import { Edit,Save,Preview,Settings } from '../assets'

function Navbar({mode, onEdit, onPreview, onPublish}) {
  return (
    <div className='flex px-5 py-5 items-center justify-between bg-white/80 backdrop-blur-md border-b border-gray-200/80'>
      <div className='flex gap-2 items-center relative z-1'>
        <div className='bg-black w-9 h-9 relative -z-1 rounded-xl'>
          <div className='flex-col left-3 top-2.5 absolute z-1'>
          <span className='absolute z-1 w-1 h-1 rounded-full bg-white'></span>
          <span className='absolute top-1.5 z-1 w-1 h-1 rounded-full bg-white'></span>
          <span className='absolute top-3 z-1 w-1 h-1 rounded-full bg-white'></span>
          </div>
          <div className='flex-col left-4.5 top-2.5 absolute z-1'>  
          <span className='absolute z-1 w-1 h-1 rounded-full bg-white'></span>
          <span className='absolute top-1.5 z-1 w-1 h-1 rounded-full bg-white'></span>
          <span className='absolute top-3 z-1 w-1 h-1 rounded-full bg-white'></span>
          </div>
        </div>
        <p className='text-sm font-bold'>FlowForm Builder</p>
      </div>
        {mode==='edit' ?
              <div className='flex gap-3'>
      <div className='flex bg-gray-100/80 p-1 rounded-lg border border-gray-200/50'>
        <button
        onClick={onEdit}
        className={mode==='preview' ? 
        'flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-all text-gray-500 hover:text-gray-700 cursor-pointer'
        :'flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-all bg-white text-gray-900 shadow-sm ring-1 ring-black/5 cursor-pointer'}>
          <Edit className='w-3 h-3'/>
          Edit
        </button>
        <button 
        onClick={onPreview}
        className={ mode === 'preview' ?
          'flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-all bg-white text-gray-900 shadow-sm ring-1 ring-black/5 cursor-pointer' :
          'flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-all text-gray-500 hover:text-gray-700 cursor-pointer'}>
          <Preview className='w-4 h-4 '/>
          Preview
        </button>
      </div>
      <button className='cursor-pointer flex gap-1 items-center h-8 p-1 px-3 bg-white hover:bg-gray-200 text-gray-700 border border-gray-200 rounded-lg '>
        <Save className='w-3 h-3'/>
        <p className='text-sm font-medium'>Save</p>
        </button>
      <button
      onClick={onPublish}
      className='cursor-pointer text-base font-medium h-8 p-1 px-3 bg-gray-900 text-white rounded-lg  shadow-sm transition-all hover:shadow-xl hover:bg-gray-700 flex items-center gap-2'>Publish</button>
      </div>
        :
      <div className='flex gap-3'>
      <div className='flex bg-gray-100/80 p-1 rounded-lg border border-gray-200/50'>
        <button
        onClick={onEdit}
        className={mode==='preview' ? 
        'flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-all text-gray-500 hover:text-gray-700 cursor-pointer'
        :'flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-all bg-white text-gray-900 shadow-sm ring-1 ring-black/5 cursor-pointer'}>
          <Edit className='w-3 h-3'/>
          Edit
        </button>
        <button 
        onClick={onPreview}
        className={ mode === 'preview' ?
          'flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-all bg-white text-gray-900 shadow-sm ring-1 ring-black/5 cursor-pointer' :
          'flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-all text-gray-500 hover:text-gray-700 cursor-pointer'}>
          <Preview className='w-4 h-4 '/>
          Preview
        </button>
      </div>
      </div>
        }

    </div>
  )
}

export default Navbar