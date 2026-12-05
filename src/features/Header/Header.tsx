import { Button, buttonVariants } from '@/src/shared/ui/kit/Button'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/src/shared/ui//kit/InputGroup"
import { SearchIcon } from 'lucide-react'

export const Header = () => {
  return (
    <header className="sticky top-0 bg-background">
      <div className="container mx-auto flex justify-between items-center gap-5 p-4">
        <a className={buttonVariants({ variant: 'secondary'})} href="#">Melodify</a>

        <InputGroup className="max-w-[500px]">
          <InputGroupInput placeholder="Поиск..." />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
        </InputGroup>

        <div className="flex items-center gap-2">
          <Button variant="secondary">Войти</Button>
          <Button variant="secondary">Регистрация</Button>
        </div>
      </div>
    </header>
  )
}