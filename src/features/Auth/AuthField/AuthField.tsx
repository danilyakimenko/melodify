import { HTMLInputAutoCompleteAttribute, HTMLInputTypeAttribute } from 'react'

interface Props {
  id: string
  label: string
  type: HTMLInputTypeAttribute
  placeholder: string
  icon: React.ReactNode
  required: boolean
  value: string
  autoComplete: HTMLInputAutoCompleteAttribute
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void
  error?: string
}

export const AuthField = ({ id, label, type, placeholder, icon, required, value, autoComplete, onChange, error }:Props) => {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-white/80" htmlFor={id}>
        {label}
      </label>
      <div className="relative">
        {icon && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40">{icon}</span>}
        <input
          className="w-full rounded-xl border border-white/10 bg-black/20 py-2.5 pl-10 pr-4 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-fuchsia-500/50 focus:bg-black/40 focus:ring-1 focus:ring-fuchsia-500/50"
          id={id}
          type={type}
          placeholder={placeholder}
          required={required}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
        />
        {error && <span className="text-red-600">{error}</span>}
      </div>
    </div>
  )
}