"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useInView } from "framer-motion";
import { ArrowUpRight, Clock3, X, ZoomIn } from "lucide-react";

const photos = [
  { src: "/clinic/reception1.jpg", alt: "ห้องต้อนรับ Smile Better", span: "lg:col-span-2" },
  { src: "/clinic/exterior-night.jpg", alt: "หน้าคลินิกยามค่ำคืน", span: "" },
  { src: "/clinic/treatment1.jpg", alt: "ห้องทำฟัน Unit 1", span: "" },
  { src: "/clinic/treatment2.jpg", alt: "ห้องทำฟัน Unit 2", span: "" },
  { src: "/clinic/reception2.jpg", alt: "พื้นที่รับรองคนไข้", span: "" },
  { src: "/clinic/exterior-day.jpg", alt: "หน้าคลินิกช่วงกลางวัน", span: "lg:col-span-2" },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState<string | null>(null);
  const titleRef = useRef(null);
  const inView = useInView(titleRef, { once: true, margin: "-60px" });

  return (
    <>
      <section id="gallery" className="bg-white px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div
            ref={titleRef}
            className="mb-12"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.6s ease, transform 0.6s ease",
            }}
          >
            <div>
              <span className="section-kicker">Our Clinic</span>
              <h2 className="mt-3 text-4xl font-bold text-w2-gray-900">
                แกลเลอรี่บรรยากาศคลินิก
              </h2>
            </div>
          </div>

          <div className="mx-auto mb-10 grid w-full max-w-[960px] items-center gap-8 rounded-[2rem] border border-w2-gray-200 bg-[linear-gradient(135deg,#f8f9fa,#eef1f4)] p-6 sm:p-8 md:grid-cols-[minmax(0,1fr)_260px] md:gap-10 lg:p-10">
            <div className="max-w-[26rem]">
              <p className="text-xs font-semibold tracking-[0.2em] text-w2-gray-500">W2 DENTAL · CLINIC TOUR</p>
              <h3 id="clinic-tour-heading" className="mt-4 text-3xl font-bold leading-snug text-w2-gray-900 sm:text-4xl">พาชมคลินิก<span className="block text-w2-gray-500">ก่อนมาพบกัน</span></h3>
              <p className="mt-5 text-base leading-8 text-w2-gray-700">ชมบรรยากาศพื้นที่ต้อนรับ ห้องทำฟัน และอุปกรณ์ภายใน W2 Dental Clinic ให้คุณรู้จักเรามากขึ้นก่อนเข้ารับบริการ</p>
              <p className="mt-5 flex items-center gap-2 text-sm text-w2-gray-500"><Clock3 size={16} aria-hidden="true" />ประมาณ 50 วินาที · กดเล่นเพื่อรับชม</p>
              <a href="#register" className="champagne-cta champagne-cta-soft mt-7 inline-flex min-h-12 items-center justify-between gap-6 rounded-xl px-5 py-3 text-sm font-semibold">นัดหมายเข้ารับบริการ<ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
            <figure className="mx-auto w-full max-w-[260px] rounded-3xl border border-white bg-white p-2 shadow-lg shadow-w2-gray-700/10">
              <video controls playsInline preload="none" width={720} height={1280} poster="/videos/w2-clinic-tour-poster.jpg" aria-labelledby="clinic-tour-heading" className="block aspect-[9/16] w-full rounded-2xl bg-w2-gray-900 object-contain">
                <source src="/videos/w2-clinic-tour.mp4" type="video/mp4" />
                เบราว์เซอร์ของคุณไม่รองรับวิดีโอ <a href="/videos/w2-clinic-tour.mp4">เปิดวิดีโอพาชมคลินิก</a>
              </video>
              <figcaption className="px-3 py-3 text-center text-xs font-semibold tracking-wider text-w2-gray-500">W2 DENTAL CLINIC</figcaption>
            </figure>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((photo, index) => (
              <button
                key={photo.src}
                className={`group relative aspect-[4/3] overflow-hidden rounded-lg bg-w2-gray-100 text-left ${photo.span}`}
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? "scale(1)" : "scale(0.97)",
                  transition: `opacity 0.5s ease ${index * 70}ms, transform 0.5s ease ${index * 70}ms`,
                }}
                onClick={() => setLightbox(photo.src)}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-w2-gray-700/45 via-transparent to-transparent opacity-90" />
                <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-3 p-5">
                  <p className="font-semibold text-white">{photo.alt}</p>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white/14 text-white backdrop-blur transition group-hover:bg-white/24">
                    <ZoomIn size={19} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {lightbox && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-w2-gray-700/92 p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute right-6 top-6 rounded-lg bg-white/10 p-3 text-white/70 transition hover:text-white"
            onClick={() => setLightbox(null)}
            aria-label="ปิดรูป"
          >
            <X size={26} />
          </button>
          <div className="relative aspect-[16/10] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <Image src={lightbox} alt="ภาพคลินิก W2 Dental Clinic" fill className="object-contain" sizes="100vw" />
          </div>
        </div>
      )}
    </>
  );
}
