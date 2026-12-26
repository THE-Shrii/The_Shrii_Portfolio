import { useEffect } from "react";

const TARGETS = [
  ".animate-headline",
  ".animate-in-up",
  ".animate-card-2",
  ".animate-card-3",
  ".animate-card-5",
  ".reveal h5",
  ".reveal .rounded-tag",
  "footer.reveal > p",
].join(",");

// Every block animates in from below when scrolling down and from above when
// scrolling up, and resets once it has left the screen so it can play again.
// gsap and ScrollTrigger come from /public/js/libs.min.js.
export default function useScrollAnimations() {
  useEffect(() => {
    const { gsap, ScrollTrigger } = window;
    if (!gsap || !ScrollTrigger) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }
    gsap.registerPlugin(ScrollTrigger);

    // Animate only the outermost match, so nested items don't fade in twice.
    const items = gsap.utils
      .toArray(TARGETS)
      .filter((el) => !el.parentElement.closest(TARGETS));

    const enter = (batch, from) =>
      gsap.fromTo(
        batch,
        { autoAlpha: 0, y: from, scale: 0.96 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          ease: "power3.out",
          // capped: a long jump (nav click) queues everything it passed
          stagger: Math.min(0.08, 0.5 / batch.length),
          overwrite: true,
        },
      );
    const hide = (batch) => gsap.set(batch, { autoAlpha: 0, overwrite: true });

    let context;
    const start = () => {
      context = gsap.context(() => {
        hide(items);
        ScrollTrigger.batch(items, {
          start: "top bottom-=20",
          end: "bottom top+=20",
          onEnter: (batch) => enter(batch, 60),
          onEnterBack: (batch) => enter(batch, -60),
          onLeave: hide,
          onLeaveBack: hide,
        });
      });
      ScrollTrigger.refresh();
    };

    // Wait for images, so positions are right and the loader has cleared.
    let timer;
    const schedule = () => {
      timer = window.setTimeout(start, 350);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      window.removeEventListener("load", schedule);
      window.clearTimeout(timer);
      context?.revert();
    };
  }, []);
}
