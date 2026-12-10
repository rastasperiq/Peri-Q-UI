"use client";

import { useEffect, useRef } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/motion";

/**
 * Full-bleed photo of the grill fire behind a home section ("Fire behind the plate").
 * Mood only: the image shows flames and embers, never food. The food on the page
 * is always the restaurant's own menu photos.
 * - Wide crop on md+, tall crop on phones (<picture>), WebP with JPEG fallback.
 * - Load (hero only): CSS keyframe settles the photo from a slow zoom.
 * - Scroll: GSAP ScrollTrigger drifts the layer slower than the page.
 * - Reduced motion: still photo.
 */
export function FireBackdrop({
  speed = 0.28,
  settle = false,
  priority = false,
  className = "",
  imgClassName = "",
}: {
  speed?: number;
  settle?: boolean;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = ref.current;
    const host = layer?.parentElement;
    if (!layer || !host || !speed || prefersReducedMotion()) return;
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      if (settle) {
        // Hero: the photo drifts down at `speed` of the scroll while the hero leaves.
        gsap.to(layer, {
          yPercent: speed * 100,
          ease: "none",
          scrollTrigger: { trigger: host, start: "top top", end: "bottom top", scrub: true },
        });
      } else {
        // Later sections: a gentle drift across the whole time the section is on screen.
        gsap.fromTo(
          layer,
          { yPercent: -speed * 50 },
          { yPercent: speed * 50, ease: "none", scrollTrigger: { trigger: host, start: "top bottom", end: "bottom top", scrub: true } },
        );
      }
    }, host);
    return () => ctx.revert();
  }, [speed, settle]);

  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-20 will-change-transform ${className}`}>
      <picture className="block h-full w-full">
        <source media="(max-width: 767px)" type="image/webp" srcSet="/brand/fire-tall-540.webp 540w, /brand/fire-tall.webp 756w" sizes="100vw" />
        <source media="(max-width: 767px)" srcSet="/brand/fire-tall-540.jpg 540w, /brand/fire-tall.jpg 756w" sizes="100vw" />
        <source type="image/webp" srcSet="/brand/fire-wide-900.webp 900w, /brand/fire-wide.webp 1344w" sizes="100vw" />
        <img
          src="/brand/fire-wide.jpg"
          srcSet="/brand/fire-wide-900.jpg 900w, /brand/fire-wide.jpg 1344w"
          sizes="100vw"
          width={1344}
          height={756}
          alt=""
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          loading={priority ? "eager" : "lazy"}
          className={`h-full w-full object-cover ${settle ? "fire-settle" : ""} ${imgClassName}`}
        />
      </picture>
    </div>
  );
}
