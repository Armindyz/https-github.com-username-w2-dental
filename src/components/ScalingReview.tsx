import { ArrowUpRight, CalendarCheck, Clock3, Play } from "lucide-react";

export default function ScalingReview() {
  return (
    <section id="scaling-review" aria-labelledby="scaling-review-heading" className="scroll-mt-24 bg-[#f5f6f8] px-5 py-12 sm:px-8 lg:py-16">
      <div className="relative isolate mx-auto max-w-[1080px] overflow-hidden rounded-[2rem] border border-white bg-[linear-gradient(120deg,#ffffff_20%,#faf9f6_65%,#f1eee6_100%)] p-6 shadow-[0_20px_70px_-40px_rgba(55,65,81,0.3)] sm:p-10 lg:px-16 lg:py-12">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-12 -z-10 h-[480px] w-[480px] rounded-full border border-w2-gold/15 bg-[radial-gradient(circle,rgba(212,168,67,0.12),transparent_70%)]" />
        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_280px] md:gap-12 lg:gap-16">
        <div className="min-w-0">
          <p className="mb-5 text-[10px] font-semibold tracking-[0.24em] text-[#677973] sm:text-xs">W2 DENTAL · PATIENT STORIES</p>
          <p className="inline-flex items-center gap-2 rounded-full border border-w2-gold/25 bg-[#fbf7ed] px-3.5 py-2 text-xs font-semibold text-[#80612e]">
            <span className="h-1.5 w-1.5 rounded-full bg-w2-gold" aria-hidden="true" />
            รีวิวจากคนไข้
          </p>
          <h2 id="scaling-review-heading" className="mt-5 text-[clamp(2rem,3.2vw,2.875rem)] font-bold leading-[1.4] text-[#304b47]">
            รีวิวขูดหินปูน<span className="block text-[#94703d]">จากคนไข้ของเรา</span>
          </h2>
          <div className="gold-title-underline mt-5" />
          <p className="mt-5 max-w-[25rem] text-base leading-8 text-[#606965]">
            <span className="font-semibold text-[#435f57]">ทำ Airflow ครั้งแรก รู้สึกอย่างไร?</span><br />
            ฟังประสบการณ์ดูแลรอยยิ้มจากคนไข้<br className="hidden lg:block" />ที่ <span className="font-semibold text-[#80612e]">W2 Dental Clinic</span> ผ่านคลิปนี้
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-w2-gray-200/70 pt-5 text-xs text-[#67726c]">
            <span className="inline-flex items-center gap-1.5"><Play size={14} className="text-w2-gold-dark" aria-hidden="true" /> ประสบการณ์จากคนไข้</span>
            <span className="inline-flex items-center gap-1.5"><Clock3 size={14} className="text-w2-gold-dark" aria-hidden="true" /> 51 วินาที</span>
          </div>
          <a href="#register" className="champagne-cta mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-bold transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-w2-gold-dark sm:w-auto">
            <CalendarCheck size={20} aria-hidden="true" />
            นัดหมายขูดหินปูน
            <ArrowUpRight size={17} className="ml-2" aria-hidden="true" />
          </a>
        </div>
        <figure className="relative mx-auto w-full max-w-[280px] rounded-[1.75rem] border border-white bg-white p-2.5 shadow-[0_20px_45px_-20px_rgba(55,65,81,0.35)] ring-1 ring-w2-gold/15">
          <video
            controls
            playsInline
            preload="none"
            poster="/videos/w2-scaling-review-1129-poster.jpg"
            width={720}
            height={1280}
            aria-label="คลิปรีวิวขูดหินปูนจากคนไข้ W2 Dental Clinic"
            className="block aspect-[9/16] w-full rounded-2xl bg-w2-gray-900 object-contain"
          >
            <source src="/videos/w2-scaling-review-1129.mp4" type="video/mp4" />
            เบราว์เซอร์ของคุณไม่รองรับวิดีโอ <a href="/videos/w2-scaling-review-1129.mp4">เปิดคลิปรีวิวขูดหินปูน</a>
          </video>
          <figcaption className="flex items-center justify-between gap-2 px-2 pb-1.5 pt-3">
            <span className="text-[10px] font-semibold tracking-[0.12em] text-[#435f57]">W2 REAL STORIES</span>
            <span className="rounded-full bg-[#f8f4ea] px-2.5 py-1 text-[10px] text-[#80612e]">กดเล่นเพื่อรับชม</span>
          </figcaption>
        </figure>
        </div>
      </div>
    </section>
  );
}
