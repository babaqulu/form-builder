import React from 'react'
import FormButton from './FormButton'
import { TextIcon, Num, CheckBox, DatePicker, TextArea, DropDown, Radio } from '../assets/index'
import {forms as FormsData} from '../data/forms'
import { useFormStore } from '../formSelector/formSelect'

function FormSelector({openSelector,onClose}) {
  const addField = useFormStore((s)=>s.addField)
  if (!openSelector) return null
  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-white/20 backdrop-blur-sm p-4 animate-in fade-in duration-200'>
    <div
    className='w-full max-w-lg bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-gray-200/50 overflow-hidden z-10 transform transition-all scale-100'>
      <div className='flex justify-between items-center px-6 py-4 border-b border-gray-100'>
        <h3 className='text-sm font-semibold text-gray-900'>Add Field</h3>
        <button onClick={onClose}
        className='cursor-pointer p-1 hover:bg-gray-100 rounded-md transition-colors text-gray-400 hover:text-gray-600'
        >x</button>
      </div>
      <div className='p-4 grid grid-cols-2 gap-3'>
      {
        FormsData.map((forms)=>{
          const Icon = forms.image
          return(
          <div key={forms.id}>
            <FormButton
            key={forms.id}
            icon={<Icon className='w-5 h-5'/>}
            formType={forms.tittle}
            formDesc={forms.subtittle}
            onClick={()=>{
              addField(forms.type);
              onClose?.()
            }}/>
          </div>
        )})}
      </div>
      
    </div>
    </div>
  )
}

export default FormSelector
