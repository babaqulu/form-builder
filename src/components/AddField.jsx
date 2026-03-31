
import FormSelector from './FormSelector'

function AddField({onClick,onClose,openSelector}) {

  return (
      <div className="flex justify-center pt-3 opacity-0 hover:opacity-100 transition-opacity ">
        <button
        onClick={onClick}
        className="cursor-pointer flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 shadow-sm rounded-full text-xs font-medium text-gray-600 hover:border-blue-400 hover:text-blue-600 hover:shadow-md transition-all transform hover:-translate-y-0.5">
          <h3 className="text-xs font-medium text-gray-600 hover:border-blue-400 hover:text-blue-600">+ Add Field</h3>
          </button>
              <FormSelector
              openSelector={openSelector}
              onClose={onClose}/>
      </div>
  )
}

export default AddField