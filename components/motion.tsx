"use client";
import { useEffect } from "react";
export function Motion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let alive = true,
      stop: () => void = () => {};
    async function setup() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (!alive) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      media.add(
        {
          enabled: "(prefers-reduced-motion: no-preference)",
          desktop: "(min-width: 760px)",
          mouse: "(hover:hover) and (pointer:fine)",
        },
        (context) => {
          if (!context.conditions?.enabled) return;
          const { desktop, mouse } = context.conditions;
          const hero = document.querySelector<HTMLElement>(".cover");
          let cleanup = () => {};
          if (hero) {
            const art = hero.querySelectorAll<HTMLElement>(".craft");
            const drift = gsap.timeline({
              repeat: -1,
              yoyo: true,
              paused: true,
            });
            art.forEach((el, i) => {
              drift.to(
                el.querySelector("img"),
                {
                  y: (i % 2 ? 1 : -1) * (desktop ? 9 : 4),
                  rotation: i % 2 ? 3 : -3,
                  duration: 3.5 + i * 0.36,
                  ease: "sine.inOut",
                },
                0,
              );
              gsap.to(el, {
                xPercent: (i % 2 ? 1 : -1) * (desktop ? 26 : 11),
                yPercent: desktop ? -28 : -10,
                rotation: i % 2 ? 15 : -13,
                ease: "none",
                scrollTrigger: {
                  trigger: hero,
                  start: "top top",
                  end: "bottom top",
                  scrub: 0.35,
                },
              });
            });
            const io = new IntersectionObserver((entries) =>
              drift.paused(!entries[0].isIntersecting),
            );
            io.observe(hero);
            const move = Array.from(art, (el, i) => ({
              x: gsap.quickTo(el.firstElementChild, "x", { duration: 0.45 }),
              y: gsap.quickTo(el.firstElementChild, "y", { duration: 0.45 }),
              k: i % 2 ? 1 : -1,
            }));
            const follow = (e?: PointerEvent) => {
              const r = hero.getBoundingClientRect();
              for (const obj of move) {
                obj.x(
                  e ? ((e.clientX - r.left) / r.width - 0.5) * 20 * obj.k : 0,
                );
                obj.y(
                  e ? ((e.clientY - r.top) / r.height - 0.5) * 20 * obj.k : 0,
                );
              }
            };
            const leave = () => follow();
            if (mouse) {
              hero.addEventListener("pointermove", follow);
              hero.addEventListener("pointerleave", leave);
            }
            cleanup = () => {
              io.disconnect();
              hero.removeEventListener("pointermove", follow);
              hero.removeEventListener("pointerleave", leave);
            };
          }
          const photo = document.querySelector(".mission-photo img");
          if (photo)
            gsap.fromTo(
              photo,
              { scale: desktop ? 1.19 : 1.07 },
              {
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: photo.parentElement,
                  start: "top bottom",
                  end: "center center",
                  scrub: 0.4,
                },
              },
            );
          gsap.utils.toArray<HTMLElement>(".list-reveal").forEach((list) => {
            gsap.from(list.querySelectorAll(".row-inner"), {
              yPercent: 78,
              rotation: 1,
              stagger: 0.07,
              duration: 0.5,
              ease: "power2.out",
              scrollTrigger: {
                trigger: list,
                start: "top 94%",
                toggleActions: "play none none reverse",
              },
            });
          });
          return cleanup;
        },
      );
      stop = () => media.revert();
    }
    setup();
    return () => {
      alive = false;
      stop();
    };
  }, []);
  return null;
}
