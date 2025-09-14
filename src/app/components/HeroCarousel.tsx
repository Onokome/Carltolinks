"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

import Switch from "@/assets/images/switch.jpeg";
import Stock from "@/assets/images/stock.jpg";

const firstCardSlides = [
  {
    img: Switch,
    title: "WAN 2.2",
    subtitle: "NEW IMAGE MODEL",
    subheading: "WAN 2.2 Image Generation",
    text: "Generate complex images with the brand new and powerful WAN 2.2 model. Exceptional prompt adherence and ultra-realistic textures.",
  },
  {
    img: Stock,
    title: "WAN 2.2",
    subtitle: "NEW IMAGE MODEL",
    subheading: "WAN 2.2 Image Generation",
    text: "Ultra-realistic textures with the brand new and powerful WAN 2.2 model. Exceptional prompt adherence and ultra-realistic textures.",
  },
  {
    img: Switch,
    title: "WAN 2.2",
    subtitle: "NEW IMAGE MODEL",
    text: "Great for photorealism & stylized art with the brand new and powerful WAN 2.2 model. Exceptional prompt adherence and ultra-realistic textures.",
  },
  {
    img: Stock,
    title: "WAN 2.2",
    subtitle: "NEW IMAGE MODEL",
    subheading: "WAN 2.2 Image Generation",
    text: "Ultra-realistic textures with the brand new and powerful WAN 2.2 model. Exceptional prompt adherence and ultra-realistic textures.",
  },
  {
    img: Stock,
    title: "WAN 2.2",
    subtitle: "NEW IMAGE MODEL",
    subheading: "WAN 2.2 Image Generation",
    text: "Ultra-realistic textures with the brand new and powerful WAN 2.2 model. Exceptional prompt adherence and ultra-realistic textures.",
  },
  {
    img: Stock,
    title: "WAN 2.2",
    subtitle: "NEW IMAGE MODEL",
    subheading: "WAN 2.2 Image Generation",
    text: "Ultra-realistic textures with the brand new and powerful WAN 2.2 model. Exceptional prompt adherence and ultra-realistic textures.",
  },
];

export default function HeroCarousel() {
  return (
    <div className="mt-8 w-full py-4 pl-6">
      <Swiper
        modules={[Navigation]}
        navigation={{ nextEl: ".hero-next", prevEl: ".hero-prev" }}
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{
          768: { slidesPerView: 1.7 },
          1024: { slidesPerView: 1.7 },
        }}
        className="w-full"
      >
        {/* Slide 1 — Nested Swiper */}
        <SwiperSlide>
          <div className="relative  h-[60vh] sm:h-[70vh] lg:h-[80vh] rounded-2xl overflow-hidden">
            <Swiper
              modules={[Pagination, Autoplay]}
              pagination={{
                el: ".nested-pagination",
                clickable: true,
                renderBullet: (index, className) =>
                  `<span class="${className} w-2 h-2 rounded-full bg-black/50 [&.swiper-pagination-bullet-active]:bg-black mx-1"></span>`,
              }}
              autoplay={{
                delay: 3000,
                disableOnInteraction: true,
              }}
              loop={true}
              onSwiper={(swiper) => {
                setTimeout(() => {
                  if (swiper.autoplay) {
                    swiper.autoplay.stop();
                  }
                }, 12000);
              }}
              spaceBetween={8}
              slidesPerView={1}
              nested
              preventClicksPropagation={false}
              className="h-full"
            >
              {firstCardSlides.map((s, i) => (
                <SwiperSlide key={i}>
                  <div className="relative h-full rounded-2xl flex flex-col justify-end p-8 text-white-neutral">
                    <Image
                      src={s.img}
                      alt={s.title}
                      fill
                      priority={i === 0}
                      className="object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent rounded-2xl" />

                    <p className="absolute top-8 left-4 text-sm font-semibold text-white-neutral">
                      {s.subtitle}
                    </p>

                    <h3
                      className="absolute top-1/3 left-1/2 -translate-x-1/2 text-center 
                       text-white-neutral text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-bold px-2"
                    >
                      {s.title}
                    </h3>

                    {/* Bottom content */}
                    <div className="absolute bottom-1 left-4 right-4 z-10 px-4 sm:px-6 lg:bottom-4">
                      {s.subheading && (
                        <h4 className="text-base sm:text-lg font-bold">
                          {s.subheading}
                        </h4>
                      )}
                      <div className="lg:flex items-center justify-between">
                        <p className="mt-2 text-xs sm:text-sm md:text-base text-card-foreground max-w-md">
                          {s.text}
                        </p>
                        <button
                          className="mt-4 bg-white-neutral text-black-neutral font-semibold rounded-full
                           px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base hover:bg-black hover:text-white
                           transition-colors duration-300"
                        >
                          Try WAN 2.2
                        </button>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          <div className="nested-pagination mt-4 flex justify-end" />
        </SwiperSlide>

        {/* Slide 2 — Static card */}
        <SwiperSlide>
          <div className="relative  h-[60vh] sm:h-[70vh] lg:h-[80vh] rounded-2xl overflow-hidden">
            <Image
              src={Switch}
              alt="FLUX.1 Krea"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-2xl" />
            <p className="absolute top-8 left-4 text-white-neutral text-sm font-semibold tracking-wider">
              OPEN SOURCE MODEL
            </p>
            <h3
              className="absolute top-1/3 left-1/2 -translate-x-1/2 text-center 
              text-white-neutral text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-bold px-2"
            >
              Open Source
            </h3>
            <div className="relative z-10 p-8 flex flex-col justify-end h-full max-w-md text-white-neutral">
              <h4 className="text-base sm:text-lg font-bold">FLUX.1 Krea</h4>
              <p className="mt-2 text-xs sm:text-sm md:text-base text-card-foreground max-w-sm">
                We&apos;re making the weights to our FLUX.1 Krea model
                open-source. Download and run our model weights, read the
                technical or generate with it in Krea Image.
              </p>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>

      {/* OUTER NAV BUTTONS */}
      <div className="pr-6 mt-2 flex justify-end gap-4">
        <button className="hero-prev p-3 bg-card-foreground rounded-full hover:cursor-pointer">
          <ChevronLeft className="w-5 h-5 text-black-neutral" />
        </button>
        <button className="hero-next p-3 bg-card-foreground rounded-full hover:cursor-pointer">
          <ChevronRight className="w-5 h-5 text-black-neutral" />
        </button>
      </div>
    </div>
  );
}
