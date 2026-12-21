export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0a0a0a] px-4 py-12 text-white">
      {/* Фоновые пятна (если хотите такой же фон, как на логине/регистрации) */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -top-[20%] -left-[10%] h-[50%] w-[50%] rounded-full bg-fuchsia-600/20 blur-[120px]" />
        <div className="absolute -bottom-[20%] -right-[10%] h-[50%] w-[50%] rounded-full bg-violet-600/20 blur-[120px]" />
      </div>

      <div className="relative z-10 w-full">{children}</div>
    </div>
  )
}