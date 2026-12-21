import { AuthCard } from '@/src/features/Auth/AuthCard'
import { LoginForm } from '@/src/features/Auth/LoginForm'

export default function LoginPage ()  {
  return (
    <AuthCard title="С возвращением" subtitle="Войдите, чтобы продолжить слушать музыку">
      <LoginForm />
    </AuthCard>
  )
}