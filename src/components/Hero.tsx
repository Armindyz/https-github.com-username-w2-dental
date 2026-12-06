"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import ClinicVideo from "./ClinicVideo";
import { CalendarCheck, ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    src: "/clinic/reception1.jpg",
    alt: "ห้องต้อนรับ W2 Dental Clinic",
  },
  {
    src: "/clinic/reception3.jpg",
    alt: "บรรยากาศภายในคลินิก",
  },
  {
    src: "/clinic/reception4.jpg",
    alt: "โซนต้อนรับของ W2 Dental Clinic",
  },
  {
    src: "/clinic/exterior-night.jpg",
    alt: "หน้าคลินิกยามค่ำคืน",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  const goTo = useCallback((index: number) => {
    setCurrent((index + slides.length) % slides.length);
  }, []);

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = () => goTo(current - 1);

  useEffect(() => {
    const timer = window.setInterval(next, 5200);
    return () => window.clearInterval(timer);
  }, [next]);

  const scrollToRegister = () => {
    document.getElementById("register")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="home" className="silver-surface relative overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.src}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            preload={index === 0}
            className="object-cover"
            sizes="100vw"
          />
        </div>
      ))}

      <div className="absolute inset-0 hero-vignette" />

      <div className="hero-content relative z-10 mx-auto flex max-w-6xl items-center px-6 pb-24 pt-28 sm:px-10 lg:px-12 lg:pt-32">
        <div className="grid w-full gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,0.7fr)] md:items-center lg:gap-20">
          <div className="min-w-0 max-w-xl">
            <div
              className="hero-logo-panel mb-7 w-full max-w-[320px] overflow-hidden rounded-2xl backdrop-blur-sm lg:mb-8 lg:max-w-[360px]"
            >
              <Image
                src="/brand/w2-logo-horizontal.png"
                alt="W2 Dental Clinic logo"
                width={760}
                height={245}
                className="hero-logo-image h-auto w-full object-contain"
                sizes="(min-width: 1024px) 360px, 320px"
                preload
              />
            </div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-w2-gold/25 bg-white/80 px-3.5 py-2 text-xs font-semibold text-w2-gray-700 backdrop-blur sm:text-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-w2-gold" aria-hidden="true" />
              W2 Dental Clinic ยินดีต้อนรับ
            </p>
            <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.3] text-[#374151] [text-shadow:0_2px_12px_rgba(255,255,255,0.6)]">
              <span className="block">เปิดบริการแล้ว</span>
            </h1>
            <div className="gold-title-underline mt-5" />
            <p className="mt-5 max-w-[30rem] text-base leading-8 text-w2-gray-700 lg:text-lg">
              ยินดีต้อนรับสู่คลินิกทันตกรรมบรรยากาศอบอุ่น พื้นที่สะอาด เครื่องมือมาตรฐาน และทีมงานที่พร้อมดูแลรอยยิ้มของคุณอย่างใส่ใจ
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={scrollToRegister}
                className="champagne-cta inline-flex items-center justify-center gap-2 rounded-lg px-7 py-4 text-base font-bold transition hover:-translate-y-0.5"
              >
                <CalendarCheck size={20} />
                นัดหมายเลย
              </button>
              <button
                onClick={() => document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" })}
                className="rounded-lg border border-w2-gray-200 bg-white/75 px-7 py-4 text-base font-bold text-w2-gray-700 backdrop-blur transition hover:border-w2-gray-300 hover:bg-white"
              >
                ดูบรรยากาศคลินิก
              </button>
            </div>
          </div>

          <ClinicVideo />
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-5">
      <button
        onClick={prev}
        className="grid h-10 w-10 place-items-center rounded-full border border-w2-gray-200 bg-white/75 text-w2-gray-700 backdrop-blur transition hover:bg-white"
        aria-label="รูปก่อนหน้า"
      >
        <ChevronLeft size={20} />
      </button>
      <div className="flex items-center gap-1">
        {slides.map((slide, index) => (
          <button
            key={slide.src}
            onClick={() => goTo(index)}
            className="group grid h-10 w-8 place-items-center"
            aria-label={`ไปยังรูปที่ ${index + 1}`}
            aria-current={index === current ? "true" : undefined}
          >
            <span className={`h-1 rounded-full transition-all ${index === current ? "w-8 bg-w2-gray-700" : "w-3 bg-w2-gray-400/50 group-hover:bg-w2-gray-700"}`} />
          </button>
        ))}
      </div>
      <button
        onClick={next}
        className="grid h-10 w-10 place-items-center rounded-full border border-w2-gray-200 bg-white/75 text-w2-gray-700 backdrop-blur transition hover:bg-white"
        aria-label="รูปถัดไป"
      >
        <ChevronRight size={20} />
      </button>
      </div>
    </section>
  );
}
