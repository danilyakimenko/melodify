'use client'

import { ReactNode, useRef, useState } from 'react'
import { LucideIcon, ChevronLeft, ChevronRight } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { FreeMode } from 'swiper/modules'
import type { Swiper as SwiperType } from 'swiper'
import 'swiper/css'
import 'swiper/css/free-mode'

import { Section } from '@/src/shared/ui/Section'
import { cn } from '@/src/shared/lib/utils'
import { Track } from '@prisma/client'

interface CardSwiperProps<T> {
  title: string
  icon?: LucideIcon
  items: Track[]
  renderItem: (item: T) => ReactNode
  getKey: (item: T) => string | number
}

export const CardSwiper = <T,>({ title, icon, items, renderItem, getKey }: CardSwiperProps<T>) => {
  const swiperRef = useRef<SwiperType | null>(null)
  const [initialized, setInitialized] = useState(false)

  return (
    <Section title={title} icon={icon}>
      <div className="group/swiper relative">
        <Swiper
          modules={[FreeMode]}
          spaceBetween={16}
          slidesPerView={2}
          freeMode
          slidesPerGroup={3}
          onSwiper={(swiper) => {
            swiperRef.current = swiper
            setInitialized(true)
          }}
          breakpoints={{
            640: { slidesPerView: 2.5, slidesPerGroup: 3 },
            768: { slidesPerView: 3.5, slidesPerGroup: 3 },
            1024: { slidesPerView: 4.5, slidesPerGroup: 3 },
            1280: { slidesPerView: 5.5, slidesPerGroup: 3 },
          }}
          className={cn(
            "!px-1 !py-2 overflow-hidden transition-opacity duration-200",
            !initialized && "opacity-0"
          )}
        >
          {items.map((item) => (
            <SwiperSlide className="!h-auto overflow-hidden" key={getKey(item)}>
              {renderItem(item)}
            </SwiperSlide>
          ))}
        </Swiper>

        {items.length > 6 && (
          <>
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              className="absolute left-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-black/60 text-white/70 opacity-0 shadow-lg backdrop-blur-xl transition-all duration-200 hover:bg-black/80 hover:text-white group-hover/swiper:opacity-100 focus-visible:opacity-100"
              aria-label="Назад"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              onClick={() => swiperRef.current?.slideNext()}
              className="absolute right-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-black/60 text-white/70 opacity-0 shadow-lg backdrop-blur-xl transition-all duration-200 hover:bg-black/80 hover:text-white group-hover/swiper:opacity-100 focus-visible:opacity-100"
              aria-label="Вперёд"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>
    </Section>
  )
}