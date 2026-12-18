import Link from 'next/link'

export default function NotFound() {
  return (
    <div>
      <h2>Ошибка 404</h2>
      <p>Страница не найдена или находится в разработке</p>
      <Link href="/public">Вернуться на главную</Link>
    </div>
  )
}