import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, CustomEase);

// Timings and curves measured on the reference site (beaveda.com).
export const motion = {
  /** Glide.js slide curve used by the reference testimonials slider. */
  slideEase: CustomEase.create("refSlide", "0.165,0.84,0.44,1"),
  slideDuration: 0.4,
  /** Testimonial autoplay interval. */
  autoplayMs: 5000,
  /** Swiper default speed used by the reference photo strip. */
  carouselDuration: 0.3,
  /** Mega menu fade. */
  menuDuration: 0.2,
  /** Section content fade-in. */
  fadeDuration: 0.8,
};

export { gsap, ScrollTrigger };
