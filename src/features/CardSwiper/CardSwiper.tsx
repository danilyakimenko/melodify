'use client'

import { ReactNode } from 'react'
import { LucideIcon, ChevronLeft, ChevronRight } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, FreeMode } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/free-mode'

import { Section } from '@/src/shared/ui/Section'

interface CardSwiperProps<T> {
  title: string
  icon?: LucideIcon
  items: T[]
  renderItem: (item: T) => ReactNode
  getKey: (item: T) => string | number
}

export const CardSwiper = <T,>({ title, icon, items, renderItem, getKey }: CardSwiperProps<T>) => {
  return (
    <Section title={title} icon={icon}>
      <div className="group/swiper relative">
        <Swiper
          modules={[Navigation, FreeMode]}
          spaceBetween={16}
          slidesPerView={2}
          freeMode
          slidesPerGroup={3}
          navigation={{
            nextEl: '.swiper-button-next-custom',
            prevEl: '.swiper-button-prev-custom',
          }}
          breakpoints={{
            640: { slidesPerView: 2.5, slidesPerGroup: 3 },
            768: { slidesPerView: 3.5, slidesPerGroup: 3 },
            1024: { slidesPerView: 4.5, slidesPerGroup: 3 },
            1280: { slidesPerView: 5.5, slidesPerGroup: 3 },
          }}
          className="!px-1 !py-2"
        >
          {items.map((item) => (
            <SwiperSlide key={getKey(item)}>
              {renderItem(item)}
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Кастомные кнопки навигации — видны только при наведении на секцию */}
        <button
          className="swiper-button-prev-custom absolute left-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-black/60 text-white/70 opacity-0 shadow-lg backdrop-blur-xl transition-all duration-200 hover:bg-black/80 hover:text-white group-hover/swiper:opacity-100 focus-visible:opacity-100 disabled:opacity-30"
          aria-label="Назад"
        >
          <ChevronLeft size={20} />
        </button>

        <button
          className="swiper-button-next-custom absolute right-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-black/60 text-white/70 opacity-0 shadow-lg backdrop-blur-xl transition-all duration-200 hover:bg-black/80 hover:text-white group-hover/swiper:opacity-100 focus-visible:opacity-100 disabled:opacity-30"
          aria-label="Вперёд"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </Section>
  )
}