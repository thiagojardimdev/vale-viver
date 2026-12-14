"use client";

import { useEffect, type RefObject } from "react";

/**
 * Escreve em `--p` o progresso (0 a 1) do elemento conforme a página rola.
 * Só escuta a rolagem enquanto o elemento está perto da tela e só toca no estilo quando o valor muda,
 * para não recalcular a página inteira a cada quadro.
 */
export function useProgresso(ref: RefObject<HTMLElement | null>, calcular: (r: DOMRect, vh: number) => number) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let quadro = 0;
    let ultimo = "";
    const atualiza = () => {
      quadro = 0;
      const p = Math.min(1, Math.max(0, calcular(el.getBoundingClientRect(), window.innerHeight))).toFixed(2);
      if (p !== ultimo) {
        ultimo = p;
        el.style.setProperty("--p", p);
      }
    };
    const aoRolar = () => {
      if (!quadro) quadro = requestAnimationFrame(atualiza);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) window.addEventListener("scroll", aoRolar, { passive: true });
        else window.removeEventListener("scroll", aoRolar);
        aoRolar();
      },
      { rootMargin: "25% 0px" },
    );
    io.observe(el);
    window.addEventListener("resize", aoRolar);
    atualiza();
    return () => {
      io.disconnect();
      cancelAnimationFrame(quadro);
      window.removeEventListener("scroll", aoRolar);
      window.removeEventListener("resize", aoRolar);
    };
  }, [ref, calcular]);
}
