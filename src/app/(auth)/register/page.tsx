import { AuthCard } from '@/src/features/Auth/AuthCard'
import { RegisterForm } from '@/src/features/Auth/RegisterForm'

export default function RegisterPage ()  {
  return (
    <AuthCard title="Создать аккаунт" subtitle="Присоединяйтесь к Melodify и наслаждайтесь музыкой">
      <RegisterForm />
    </AuthCard>
  )
}