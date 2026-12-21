export const AuthForm = ({ children }: { children: React.ReactNode}) => {
  return (
    <div
      className='rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-2xl sm:p-8'
    >
      {children}
    </div>
  )
}