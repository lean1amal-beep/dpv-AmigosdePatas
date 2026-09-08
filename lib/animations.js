"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useGsapAnimations() {
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Hero entrance
      const heroContent = document.querySelector("[data-hero-content]");
      if (heroContent) {
        gsap.from(heroContent.children, {
          y: 40,
          opacity: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: "power3.out",
          delay: 0.3,
        });
      }

      // Hero paw prints gentle float
      const heroPaws = document.querySelector("[data-hero] [data-paw-field]");
      if (heroPaws) {
        gsap.from(heroPaws, {
          opacity: 0,
          duration: 1.4,
          delay: 0.6,
          ease: "power2.out",
        });
        const paws = heroPaws.querySelectorAll("[data-paw]");
        paws.forEach((paw, i) => {
          gsap.to(paw, {
            y: `random(-8, 8)`,
            x: `random(-4, 4)`,
            rotation: `+=${gsap.utils.random(-6, 6)}`,
            duration: gsap.utils.random(3, 5),
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: i * 0.3,
          });
        });
      }

      // Scroll-triggered section reveals
      const revealSections = document.querySelectorAll("[data-reveal]");
      revealSections.forEach((section) => {
        const inner = section.querySelector(":scope > div:last-child") || section.querySelector(":scope > div");
        if (!inner) return;
        gsap.from(inner, {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            once: true,
          },
        });
      });

      // Service list stagger
      const serviceList = document.querySelector("[data-service-list]");
      if (serviceList) {
        gsap.from(serviceList.children, {
          x: 30,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: serviceList,
            start: "top 80%",
            once: true,
          },
        });
      }

      // Testimonial cards stagger
      const testimonialGrid = document.querySelector("[data-testimonial-grid]");
      if (testimonialGrid) {
        gsap.from(testimonialGrid.children, {
          y: 24,
          opacity: 0,
          duration: 0.6,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: testimonialGrid,
            start: "top 80%",
            once: true,
          },
        });
      }

      // Instagram grid stagger
      const instaGrid = document.querySelector("[data-insta-grid]");
      if (instaGrid) {
        gsap.from(instaGrid.children, {
          scale: 0.85,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "back.out(1.4)",
          scrollTrigger: {
            trigger: instaGrid,
            start: "top 80%",
            once: true,
          },
        });
      }

      // All paw fields subtle floating animation
      const allPawFields = document.querySelectorAll("[data-paw-field]");
      allPawFields.forEach((field) => {
        if (field.closest("[data-hero]")) return;
        const fieldPaws = field.querySelectorAll("[data-paw]");
        fieldPaws.forEach((paw, i) => {
          gsap.to(paw, {
            y: `random(-6, 6)`,
            rotation: `+=${gsap.utils.random(-4, 4)}`,
            duration: gsap.utils.random(3.5, 5.5),
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: i * 0.4,
          });
        });
      });

      // WhatsApp FAB entrance
      const fab = document.querySelector("[aria-label='Pedir orçamento pelo WhatsApp']");
      if (fab) {
        gsap.from(fab, {
          scale: 0,
          opacity: 0,
          duration: 0.6,
          ease: "back.out(2)",
          delay: 1.2,
        });
      }
    });

    return () => ctx.revert();
  }, []);
}
