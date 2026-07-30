const baseClass =
  'relative w-full py-3 px-6 rounded-lg font-semibold text-base border-none cursor-pointer ' +
  'transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ' +
  'disabled:cursor-not-allowed disabled:opacity-60 ' +
  'hover:shadow-[0_8px_25px_rgba(0,102,204,0.35)] hover:-translate-y-0.5 ' +
  'active:scale-[0.97] active:translate-y-0 ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066cc]'

const primaryClass =
  'bg-[#0066cc] text-white ' +
  'hover:bg-[#0052a3] ' +
  'disabled:bg-[#0066cc]'

const spinnerClass =
  'inline-block w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin'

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
