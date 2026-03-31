import React from 'react'
import { useFormStore } from '../formSelector/formSelect'
import EmptySideBar from './EmptySideBar';
import AddField from './AddField';
import { Settings, Delete, UpArrow, DownArrow } from '../assets/index'

function WithFields({openSelector,setOpenSelector}) {
    const fields = useFormStore((s)=>s.fields)
    const removeField = useFormStore((s) => s.removeField);
    const selectedFieldId = useFormStore((s) => s.selectedFieldId);
    const selectField = useFormStore((s) => s.selectField);
    const deselectField = useFormStore((s) => s.deselectField)
    const selectedField = fields.find((field)=>field.id===selectedFieldId)
    const moveFieldUp = useFormStore((s) => s.moveFieldUp);
    const moveFieldDown = useFormStore((s) => s.moveFieldDown);
    
        const renderField = (field) => {
    switch (field.type) {
      case "text":
        return (
          <input
            className="w-full px-3 py-2.5 bg-gray-50 border border-transparent rounded-lg text-sm text-gray-500 focus:bg-white focus:border-blue-500/30 focus:ring-2 focus:ring-blue-500/10 transition-all pointer-events-none"
            placeholder={field.placeholder || ""}
            required={field.required}
          />
        );

      case "number":
        return (
          <input
            type="number"
            className="w-full border border-gray-200 rounded-xl px-3 py-2"
            placeholder={field.placeholder || ""}
            required={field.required}
          />
        );

      case "checkbox":
        return (
          field.options.map((a,idx)=>
            (
              <label key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                <input type="checkbox" defaultChecked={field.defaultChecked} required={field.required} />
                {a}
              </label>
            ))

        );

      case "date":
        return (
          <input
            type="date"
            className="w-full border border-gray-200 rounded-xl px-3 py-2"
            required={field.required}
          />
        );

      case "textarea":
        return (
          <textarea
            rows={field.rows ?? 4}
            className="w-full border border-gray-200 rounded-xl px-3 py-2"
            placeholder={field.placeholder || ""}
            required={field.required}
          />
        );

      case "dropdown":
        return (
          <select className="w-full border border-gray-200 rounded-xl px-3 py-2" required={field.required}>
            {(field.options ?? []).map((opt, idx) => (
              <option key={idx} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        );

      case "radio":
        return (
          <div className="space-y-2">
            {(field.options ?? []).map((opt, idx) => (
              <label key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                <input type="radio" name={field.id} required={field.required}/>
                {opt}
              </label>
            ))}
          </div>
        );

      default:
        return <div className="text-sm text-red-500">Unknown type: {field.type}</div>;
    }
  };
    
  return (
<main className='flex-1 flex overflow-hidden h-screen '>
                <div onClick={() => deselectField()} className="flex-1 relative overflow-hidden flex flex-col pt-8">
                  {fields.map((field,i) => (
                    <div key={field.id}  className='overflow-y-auto pt-2 pb-2'>
                    <div className='max-w-2xl mx-auto space-y-4 '>
                      <div 
                      onClick={(e)=>{
                        e.stopPropagation()
                        selectField(field.id)}}
                      className={selectedFieldId===field.id ? "relative group px-6 py-5 rounded-2xl border transition-all duration-200 cursor-pointer bg-white border-blue-500/50 ring-4 ring-blue-500/5 shadow-lg z-10" : 
                        "relative group px-6 py-5 rounded-2xl border transition-all duration-200 cursor-pointer bg-white border-transparent hover:border-gray-200 shadow-sm hover:shadow-md"}>
                    <div className={ selectedFieldId===field.id ?
                    "absolute -right-12 top-0 flex flex-col gap-2 transition-all duration-200 opacity-100 translate-x-0"
                    :"absolute -right-12 top-0 flex flex-col gap-2 transition-all duration-200 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 pointer-events-none group-hover:pointer-events-auto " }>
                    <button
                          onClick={(e) =>{ 
                            e.stopPropagation();
                            selectField(field.id)
                            removeField(field.id)}}
                          className="p-2 bg-white text-gray-400 hover:text-red-500 rounded-lg shadow-sm border border-gray-100 hover:border-red-100 transition-colors cursor-pointer"
                        >
                          <Delete className='w-4 h-4'/>
                    </button>
                    <div className='flex flex-col bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden'>
                      <button
                        onClick={(e) => {
                        e.stopPropagation();
                        moveFieldUp(field.id);
                        selectField(field.id);
                      }}
                      disabled={i === 0}
                      className='p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 disabled:opacity-30 cursor-pointer'>
                        <UpArrow className='w-4 h-4'/>
                      </button>
                      <div className='h-[1px] bg-gray-100 w-full'></div>
                      <button
                        onClick={(e) => {
                        e.stopPropagation();
                        moveFieldDown(field.id);
                        selectField(field.id);
                      }}
                      disabled={i === fields.length - 1}
                      className='p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 disabled:opacity-30 cursor-pointer'>
                        <DownArrow className='w-4 h-4'/>
                      </button>
                    </div>
                    </div>
                    <div >
                      <div className="flex items-baseline justify-between mb-2">
                          <label className="flex gap-1 text-sm font-medium text-gray-700">
                            {field.label} {selectedField?.required ? 
                            (
                              <p className="block text-sm font-medium text-red-600">*</p>
                            ) : ""}
                          </label>
                      </div>
                      <div className='w-full bg-gray-50 border border-transparent rounded-3xl text-sm text-gray-500 focus:bg-white focus:border-blue-500/30 focus:ring-2 focus:ring-blue-500/10 transition-all pointer-events-none'>

                      {renderField(field)}
                      </div>
                    </div>
                      </div>
                      </div>
                    </div>
                  ))}

                  <AddField onClick={() => setOpenSelector(true)} onClose={() => setOpenSelector(false)} openSelector={openSelector}/>
                </div>
                <EmptySideBar/>
                </main>
  )
}

export default WithFields
