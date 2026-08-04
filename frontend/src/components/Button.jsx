const baseClass =
  'relative w-full py-3 px-6 rounded-full font-semibold text-base border-none cursor-pointer ' +
  'transition-all duration-300 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] ' +
  'disabled:cursor-not-allowed disabled:opacity-60 ' +
  'hover:shadow-[0_15px_30px_rgba(255,255,255,0.25)] hover:-translate-y-0.5 hover:scale-[1.03] ' +
  'active:scale-[0.97] active:translate-y-0 ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2a75ff]'

const primaryClass =
  'bg-[#ffffff] text-[#1a1c1e] ' +
  'hover:bg-[#f0f2f5] ' +
  'disabled:bg-[#ffffff]'

const spinnerClass =
  'inline-block w-5 h-5 border-2 border-[#1a1c1e]/30 border-t-[#1a1c1e] rounded-full animate-spin'

export default function Button({ children, isLoading, disabled, onClick, type = 'submit' }) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      onClick={onClick}
      className={`${baseClass} ${primaryClass}`}
    >
      {isLoading ? (
        <span className="inline-flex items-center justify-center gap-2">
          <span className={spinnerClass} />
          <span>Processing...</span>
        </span>
      ) : (
        children
      )}
    </button>
  )
}