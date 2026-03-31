
import FormSelector from './FormSelector'

function StartBtn({onClick,onClose,openSelector}) {

  return (
      <div className="flex flex-col items-center justify-center pt-20 text-center animate-in fade-in zoom-in duration-300">
        <button
        onClick={onClick}
        className="cursor-pointer group flex flex-col items-center justify-center w-full h-90 border-2 border-dashed border-gray-300 rounded-2xl bg-white/50 hover:bg-white hover:border-blue-400/50 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300">
        <div className="w-12 h-12 text-2xl bg-gray-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-blue-50 transition-all duration-300 text-gray-600 group-hover:text-blue-400">
          +
          </div>
          <h3 className="text-base font-semibold text-gray-900">Start Building</h3>
          <p className="text-sm text-gray-500 mt-1">Click to add your first field</p>
          </button>
              <FormSelector
              openSelector={openSelector}
              onClose={onClose}/>
      </div>
  )
}

export default StartBtn