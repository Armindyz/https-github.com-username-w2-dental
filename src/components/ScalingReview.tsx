import { CalendarCheck } from "lucide-react";

export default function ScalingReview() {
  return (
    <section id="scaling-review" aria-labelledby="scaling-review-heading" className="scroll-mt-24 border-y border-w2-gray-200 bg-w2-mist/50 px-5 py-16 sm:py-20 lg:px-8">
      <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[1fr_0.85fr] md:gap-16">
        <div>
          <p className="text-sm font-semibold tracking-widest text-w2-gray-500">รีวิวจากคนไข้</p>
          <h2 id="scaling-review-heading" className="mt-4 text-3xl font-bold leading-snug text-w2-gray-900 sm:text-4xl">
            รีวิวขูดหินปูน<span className="block">จากคนไข้</span>
          </h2>
          <div className="gold-title-underline mt-5" />
          <p className="mt-6 max-w-lg text-base leading-8 text-w2-gray-700 sm:text-lg">
            รับชมประสบการณ์ขูดหินปูนที่ W2 Dental Clinic ผ่านคลิปรีวิวจากคนไข้
          </p>
          <a href="#register" className="champagne-cta mt-8 inline-flex items-center justify-center gap-2 rounded-lg px-7 py-4 text-base font-bold transition hover:-translate-y-0.5">
            <CalendarCheck size={20} aria-hidden="true" />
            นัดหมายขูดหินปูน
          </a>
        </div>
        <figure className="mx-auto w-full max-w-[360px] rounded-3xl border border-w2-gray-200 bg-white p-2 shadow-xl shadow-w2-gray-700/10">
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
          <figcaption className="px-3 py-4 text-center text-xs leading-5 text-w2-gray-500">กดเล่นเพื่อรับชม · ประมาณ 51 วินาที</figcaption>
        </figure>
      </div>
    </section>
  );
}
