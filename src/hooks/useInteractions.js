import { useEffect } from "react";

// Page-wide effects: back-to-top visibility,
// stat count-up and the card spotlight.
export default function useInteractions() {
  useEffect(() => {
    const root = document.documentElement;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const onScroll = () => {
      root.classList.toggle("is-scrolled", window.scrollY > window.innerHeight);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const countUp = (el) => {
      const match = el.textContent.match(/^(\d+)\+$/);
      if (!match || calm) return;
      const target = Number(match[1]);
      const start = performance.now();
      const step = (now) => {
        const t = Math.min((now - start) / 1200, 1);
        el.textContent = `${Math.round(target * t)}+`;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          countUp(target);
          observer.unobserve(target);
        });
      },
      { threshold: 0.2 },
    );
    document
      .querySelectorAll(".achievements__number")
      .forEach((el) => observer.observe(el));

    const spotlight = (event) => {
      const card = event.target.closest?.(
        ".cards__card, .tools-cards__card, .achievements__card, .socials-cards__card",
      );
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - box.left}px`);
      card.style.setProperty("--my", `${event.clientY - box.top}px`);
    };
    document.addEventListener("pointermove", spotlight, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointermove", spotlight);
      observer.disconnect();
    };
  }, []);
}
