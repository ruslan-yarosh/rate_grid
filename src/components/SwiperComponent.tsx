"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { TVSeries } from "@/types";
import { VerticalCard } from "./VerticalCard";
import type { Swiper as SwiperInstance } from 'swiper';
import { Navigation } from 'swiper/modules';
import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

type Props = {
  tvSeries: TVSeries[],
  storageKey: string | undefined,
}

export const SwiperComponent = ({ tvSeries, storageKey }: Props) => {
  const swiperRef = useRef<SwiperInstance | null>(null);

  const pathname = usePathname();

  const getSavedIndex = (): number => {
    if (!storageKey) return 0;
    if (typeof window === 'undefined') return 0;
    const saved = sessionStorage.getItem(storageKey);
    return saved ? Number(saved) : 0;
  };

  const handleSlideChange = (swiper: SwiperInstance) => {
    if (!storageKey) return;
    sessionStorage.setItem(storageKey, String(swiper.activeIndex));
  };

  useEffect(() => {
    swiperRef.current?.update();
  }, [pathname]);

  useEffect(() => {
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) swiperRef.current?.update();
    };
    window.addEventListener('pageshow', onPageShow);
    return () => window.removeEventListener('pageshow', onPageShow);
  }, []);

  return (
    <Swiper
      onSwiper={(swiper) => (swiperRef.current = swiper)}
      modules={[Navigation]}
      navigation={true}
      spaceBetween={15}
      onSlideChange={handleSlideChange}
      initialSlide={getSavedIndex()}
      breakpoints={{
        320: {
          slidesPerView: 2,
          slidesPerGroup: 2,
        },

        450: {
          slidesPerView: 2.5,
          slidesPerGroup: 2,
        },

        550: {
          slidesPerView: 3,
          slidesPerGroup: 3,
        },

        630: {
          slidesPerView: 3.5,
        },

        780: {
          slidesPerView: 4,
          slidesPerGroup: 4,
        },

        885: {
          slidesPerView: 4.5,
        },

        975: {
          slidesPerView: 5,
          slidesPerGroup: 5,
        },

        1280: {
          slidesPerView: 6,
          slidesPerGroup: 6,
        },
      }}
    >
      {tvSeries.map((show, i) => (
        <SwiperSlide key={show.id} className="bg-transparent!">
          <div className="rounded-lg grow shadow-(--shadow-custom) border border-border translate-y-0 transition-all duration-500 lg:hover:-translate-y-4">
            <Link href={`/details/${show.id}`}>
              <VerticalCard show={show} index={i} />
            </Link>
          </div>
          <div className="swiper-lazy-preloader"></div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};
