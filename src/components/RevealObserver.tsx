"use client";
import { useEffect } from "react";

export default function RevealObserver() {
  useEffect(() => {
    // Cria o observador que vigia a tela
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Quando a seção aparece na tela, adiciona a classe de animação
          entry.target.classList.add("fade-up");
          observer.unobserve(entry.target); // Para de vigiar depois que animou
        }
      });
    }, { threshold: 0.15 }); // 15% da seção precisa aparecer para animar

    // Procura todas as seções que têm a classe "reveal-section"
    const elements = document.querySelectorAll(".reveal-section");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return null;
}