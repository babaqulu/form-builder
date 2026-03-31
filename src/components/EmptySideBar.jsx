import React from 'react'
import { Settings } from '../assets/index'
import { useFormStore } from '../formSelector/formSelect'


function EmptySideBar() {
    const fields = useFormStore((state)=>state.fields)
    const selectedFieldId = useFormStore((state)=>state.selectedFieldId)
    const selectedField = fields.find((field)=>field.id===selectedFieldId)
    const updateSelectedField = useFormStore((state) => state.updateSelectedField);
    const addOptionsToSelectedField = useFormStore((state) => state.addOptionsToSelectedField);
    const updateSelectedFieldOption = useFormStore((state) => state.updateSelectedFieldOption);
    const removeSelectedFieldOption = useFormStore((state) => state.removeSelectedFieldOption);
    const fieldsWithPlaceholder = ["text","number","textarea"]
  return (
    <aside className='w-80 bg-white border-l border-gray-200 h-screen flex flex-col z-20'>
      {
        selectedField ?
        (
        <div className="h-full flex flex-col bg-white">
          <div className='px-6 py-5 border-b border-gray-100'>
          <div className='flex items-center gap-2'>
            <span className='px-2 py-1 rounded-md text-[10px] font-bold bg-gray-100 text-gray-500 uppercase tracking-wider'>{selectedField.type.toUpperCase()}</span>
          </div>
          <h2 className='text-base font-semibold text-gray-900 mt-2'>Properties</h2>
          </div>
          <div className='flex-1 overflow-y-auto p-6 space-y-6'>

            {/* Label */}
            <div className='space-y-2'>
              <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                Label
              </label>
              <input
                type="text"
                value={selectedField.label || ""}
                onChange={(e) =>
                  updateSelectedField({ label: e.target.value })
                }
                className="w-full px-3 py-2 bg-gray-50 border border-transparent rounded-lg text-sm focus:bg-white focus:border-blue-500/20 focus:ring-2 focus:ring-blue-500/10 outline-none transition-all"
              />
            </div>

            {/* Placeholder */}
            <div className='space-y-2'>
              {fieldsWithPlaceholder.includes(selectedField.type) && (
              <>
                <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                  Placeholder
                </label>
                <input
                  type="text"
                  placeholder={selectedField.placeholder || ""}
                  onChange={(e) =>
                    updateSelectedField({ placeholder: e.target.value })
                  }
                  className="w-full px-3 py-2 bg-gray-50 border border-transparent rounded-lg text-sm focus:bg-white focus:border-blue-500/20 focus:ring-2 focus:ring-blue-500/10 outline-none transition-all"
                />
              </>
              )}
            </div>

            {/* Required */}
            <div className="flex items-center justify-between py-2">
              {/* <input
                id="required"
                type="checkbox"
                checked={selectedField.required || false}
                onChange={(e) =>
                  updateSelectedField({ required: e.target.checked })
                }
              /> */}
              <label htmlFor="required" className="text-sm font-medium text-gray-700">
                Required
              </label>
              <button onClick=
                {() =>updateSelectedField({ required: !selectedField.required })
                } className={selectedField.required ? 
                'relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none bg-blue-600 cursor-pointer'
                :'relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none bg-gray-200 cursor-pointer'}>
                <span className={selectedField.required ? 'inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform translate-x-4.5 cursor-pointer'
                :'inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform translate-x-1 cursor-pointer'
                }></span>
              </button>

            </div>
          {["radio", "dropdown", "checkbox"].includes(selectedField.type) && (
            <div className="space-y-3 pt-4 border-t border-gray-100">
              <div className="flex justify-between items-center">
                <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wide">Options</h3>

                <button
                  type="button"
                  onClick={addOptionsToSelectedField}
                  className="px-1 rounded hover:bg-gray-100 text-blue-600 transition-colors text-2xl cursor-pointer"
                >
                  +
                </button>
              </div>

              <div className="space-y-2">
                {selectedField.options?.map((option, index) => (
                  <div key={index} className="flex items-center gap-2 group">
                    <div className='w-1.5 h-1.5 rounded-full bg-gray-300'></div>
                    <input
                      type="text"
                      value={option}
                      onChange={(e) => updateSelectedFieldOption(index, e.target.value)}
                      className="flex-1 px-2 py-1 bg-transparent border-b border-transparent hover:border-gray-200 focus:border-blue-500 text-sm focus:outline-none transition-colors"
                    />

                    <button
                      type="button"
                      onClick={() => removeSelectedFieldOption(index)}
                      className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-500 transition-all cursor-pointer text-xl"
                    >
                      x
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
          </div>
        </div>
        )
        :
        (
        <div className="h-full flex flex-col items-center justify-center p-6 text-center bg-gray-50/50">
        <div className='w-12 h-12 bg-white border border-gray-100 rounded-xl flex items-center justify-center mb-3 shadow-sm'>
        <Settings className='w-6 h-6 fill-gray-400'/>
        </div>
        <p className='text-sm font-medium text-gray-500'>Select an element to edit</p>
        </div>
        ) 
      }

    </aside>
  )
}

export default EmptySideBar
