import { CalendarCheck } from "lucide-react";

export default function ScalingReview() {
  return (
    <section id="scaling-review" aria-labelledby="scaling-review-heading" className="scroll-mt-24 border-y border-w2-gray-200 bg-[linear-gradient(135deg,#f8f9fb_0%,#eef1f5_100%)] px-6 py-12 sm:px-10 sm:py-14 lg:px-8 lg:py-16">
      <div className="mx-auto grid max-w-[960px] items-center gap-9 md:grid-cols-[minmax(0,1fr)_280px] md:gap-12 lg:gap-20">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-w2-gold/20 bg-white/80 px-3.5 py-2 text-xs font-semibold text-w2-gray-500 sm:text-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-w2-gold" aria-hidden="true" />
            รีวิวจากคนไข้
          </p>
          <h2 id="scaling-review-heading" className="mt-5 text-[clamp(2rem,3vw,2.75rem)] font-bold leading-[1.4] text-w2-gray-900">
            รีวิวขูดหินปูน<span className="block">จากคนไข้</span>
          </h2>
          <div className="gold-title-underline mt-5" />
          <p className="mt-5 max-w-[26rem] text-base leading-8 text-w2-gray-700 lg:text-lg">
            รับชมประสบการณ์ขูดหินปูนที่ W2 Dental Clinic ผ่านคลิปรีวิวจากคนไข้
          </p>
          <a href="#register" className="champagne-cta mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-bold transition hover:-translate-y-0.5 sm:w-auto">
            <CalendarCheck size={20} aria-hidden="true" />
            นัดหมายขูดหินปูน
          </a>
        </div>
        <figure className="mx-auto w-full max-w-[280px] rounded-3xl border border-w2-gray-200/80 bg-white p-2 shadow-[0_16px_40px_-16px_rgba(55,65,81,0.25)]">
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
          <figcaption className="px-2 pb-2 pt-3 text-center text-xs leading-5 text-w2-gray-500">กดเล่นเพื่อรับชม · ประมาณ 51 วินาที</figcaption>
        </figure>
      </div>
    </section>
  );
}
