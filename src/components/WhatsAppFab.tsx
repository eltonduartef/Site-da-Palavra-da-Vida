"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "./BrandIcons";
import { CHURCH, hasPhone } from "@/lib/church";

export default function WhatsAppFab() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!hasPhone) return null;

  return (
    <a
      href={`https://wa.me/${CHURCH.phoneRaw}?text=${encodeURIComponent("Olá, paz! Vim pelo site da Igreja MPV e quero conversar.")}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Conversar com a Igreja MPV no WhatsApp"
      className={`fixed bottom-6 right-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-[#06341c] shadow-[0_14px_38px_-8px_rgba(37,211,102,0.6)] transition-all duration-500 hover:scale-110 sm:bottom-8 sm:right-8 sm:h-16 sm:w-16 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <WhatsAppIcon size={30} />
    </a>
  );
}
