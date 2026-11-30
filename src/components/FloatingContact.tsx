import { Phone } from "lucide-react";
import { BRAND_INFO } from "../data";
import zaloIcon from "../assets/zalo.svg";

export default function FloatingContact() {
  return (
    <div className="fixed bottom-[5.25rem] right-6 z-[99998] flex flex-col items-center gap-3 md:bottom-24">
      <a href={`tel:${BRAND_INFO.hotlineTel}`} aria-label={`Gọi hotline ${BRAND_INFO.hotline}`}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-primary-brand shadow-[0_10px_30px_rgba(124,20,43,0.18)] ring-1 ring-primary-brand/15 transition-transform duration-300 hover:-translate-y-1 md:hidden">
        <Phone className="h-5 w-5" />
      </a>
      <a href={BRAND_INFO.zaloUrl} target="_blank" rel="noopener noreferrer" aria-label="Chat Zalo với Mars Group"
        className="group relative flex h-12 w-12 items-center justify-center md:h-14 md:w-14">
        <span className="zalo-ping absolute inset-0 rounded-full bg-[#0068ff]/40" aria-hidden="true" />
        <span className="relative flex h-full w-full items-center justify-center rounded-full bg-white shadow-[0_10px_30px_rgba(0,104,255,0.28)] ring-1 ring-[#0068ff]/15 transition-transform duration-300 group-hover:-translate-y-1">
          <img src={zaloIcon} alt="" className="h-8 w-8 md:h-9 md:w-9" />
        </span>
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-plum px-3 py-1.5 text-[11px] font-semibold tracking-wide text-white opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100 md:block">
          Chat Zalo ngay
        </span>
      </a>
    </div>
  );
}
