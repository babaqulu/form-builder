import React from 'react'
import { useFormStore } from '../formSelector/formSelect'
import StartBtn from './StartBtn'
import EmptySideBar from './EmptySideBar'

function WithoutFields({openSelector, setOpenSelector}) {
    const deselectField = useFormStore((s) => s.deselectField)
  return (
      <main  className='flex-1 flex overflow-hidden h-screen '>
        <div onClick={() => deselectField()} className='bg-gray-100/50 flex-1 relative overflow-hidden flex flex-col'>
              <div className="flex-1 overflow-y-auto p-8">
                <div className="max-w-2xl mx-auto space-y-4 pb-20">
                  <StartBtn onClick={() => setOpenSelector(true)} onClose={() => setOpenSelector(false)} openSelector={openSelector}/>
                </div>
              </div>
          </div>
          <EmptySideBar/> 
      </main>
  )
}

export default WithoutFields
