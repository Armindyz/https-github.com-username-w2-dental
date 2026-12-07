"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";

const packages = [
  { name: "Classic Clean", image: "classic-clean.png", price: "999", description: "ขูดหินปูน + เคลือบฟลูออไรด์" },
  { name: "Deep Clean", image: "deep-clean.png", price: "1,499", description: "ขูดหินปูน + Airflow" },
  { name: "Premium Clean", image: "premium-clean.png", price: "3,990", description: "ขูดหินปูน + ฟอกสีฟัน" },
];

export default function CleanPackages() {
  const [selected, setSelected] = useState<(typeof packages)[number] | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!selected) return;
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [selected]);

  return (
    <section aria-labelledby="clean-packages-heading" className="mb-12 border-b border-w2-gray-200 pb-10">
      <h3 id="clean-packages-heading" className="text-xl font-bold text-w2-gray-900 sm:text-2xl">แพ็กเกจขูดหินปูนและดูแลรอยยิ้ม</h3>
      <p className="mt-2 text-sm leading-6 text-w2-gray-500">เลือกแพ็กเกจที่เหมาะกับคุณ · กดรูปเพื่อดูรายละเอียด</p>
      <p className="mt-3 text-xs text-w2-gray-500 lg:hidden">เลื่อนซ้าย–ขวาเพื่อดูแพ็กเกจทั้งหมด</p>
      <div className="mt-6 grid auto-cols-[90%] grid-flow-col snap-x snap-mandatory gap-6 overflow-x-auto pb-4 lg:grid-flow-row lg:grid-cols-3 lg:overflow-visible" aria-label="แพ็กเกจดูแลรอยยิ้มทั้งหมด" tabIndex={0}>
        {packages.map((pack) => (
          <article key={pack.name} className="package-card flex min-w-0 snap-start flex-col rounded-2xl bg-white p-3">
            <button type="button" onClick={() => setSelected(pack)} aria-label={`ดูรูปขยาย ${pack.name}`} className="overflow-hidden rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-w2-gold-dark">
              <Image src={`/promotions/${pack.image}`} alt={`${pack.name} ${pack.description} ราคา ${pack.price} บาท`} width={1254} height={1254} sizes="(max-width: 1023px) 85vw, 400px" className="aspect-square h-auto w-full object-contain" />
            </button>
            <div className="flex flex-1 flex-col px-1 pb-1 pt-4">
              <h4 className="text-lg font-bold text-w2-gray-900">{pack.name}</h4>
              <p className="mt-2 text-sm leading-6 text-w2-gray-700">{pack.description}</p>
              <p className="mb-5 mt-4 text-2xl font-bold text-[#8a6828]">{pack.price} <span className="text-base font-medium">บาท</span></p>
              <a href="#register" aria-label={`นัดหมายแพ็กเกจ ${pack.name}`} className="champagne-cta champagne-cta-soft mt-auto flex min-h-12 items-center justify-between gap-3 rounded-xl px-5 py-3 text-sm font-semibold"><span>นัดหมายแพ็กเกจนี้</span><ArrowUpRight size={17} strokeWidth={1.5} aria-hidden="true" /></a>
            </div>
          </article>
        ))}
      </div>
      <dialog ref={dialogRef} aria-labelledby="clean-package-dialog-title" onClose={() => setSelected(null)} onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current?.close(); }} className="fixed inset-0 m-auto max-h-[92dvh] w-[min(94vw,800px)] max-w-none overflow-y-auto rounded-2xl border-0 bg-white p-0 shadow-2xl backdrop:bg-black/75">
        {selected && <>
          <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-w2-gray-100 bg-white/95 px-5 py-3 backdrop-blur">
            <h3 id="clean-package-dialog-title" className="font-bold text-w2-gray-900">{selected.name} · {selected.price} บาท</h3>
            <button type="button" autoFocus onClick={() => dialogRef.current?.close()} aria-label="ปิดรูปแพ็กเกจ" className="rounded-lg p-3 hover:bg-w2-gray-100 focus-visible:outline-2"><X size={22} /></button>
          </div>
          <div className="p-4">
            <Image src={`/promotions/${selected.image}`} alt={`${selected.name} ${selected.description} ราคา ${selected.price} บาท`} width={1254} height={1254} sizes="(max-width: 850px) 90vw, 768px" className="h-auto w-full rounded-lg" />
            <a href={`/promotions/${selected.image}`} target="_blank" rel="noopener noreferrer" className="block p-3 text-center text-sm text-[#8a6828] underline underline-offset-4">เปิดภาพต้นฉบับเพื่อซูมอ่าน (แท็บใหม่)</a>
            <a href="#register" onClick={() => dialogRef.current?.close()} className="champagne-cta champagne-cta-soft mt-2 flex min-h-12 items-center justify-between gap-3 rounded-xl px-5 py-3 font-semibold"><span>นัดหมายแพ็กเกจนี้</span><ArrowUpRight size={17} strokeWidth={1.5} aria-hidden="true" /></a>
          </div>
        </>}
      </dialog>
    </section>
  );
}
