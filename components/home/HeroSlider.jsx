"use client";

import { useState } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import { motion } from "motion/react";
import { LibraryScene, CommunityScene, PumpScene } from "./HeroArt";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

const slides = [
  {
    heading: "Clean water for 300 families starts with 50 credits.",
    title:
      "Back the local projects you believe in. Every credit you give is held until the creator reviews it, so your support always lands where you meant it.",
    cta: { label: "Explore campaigns", href: "/campaigns" },
    art: PumpScene,
  },
  {
    heading: "Your idea deserves more than a group chat.",
    title:
      "Launch a campaign in minutes, share your story and reward the people who believe in you. Withdraw once you have raised 200 credits.",
    cta: { label: "Start a campaign", href: "/register" },
    art: LibraryScene,
  },
  {
    heading: "Small amounts. Together, a big change.",
    title:
      "Buy credits once, spread them across campaigns, and follow every approval from your dashboard. Rejected contributions return to you instantly.",
    cta: { label: "Get 50 free credits", href: "/register" },
    art: CommunityScene,
  },
];

export default function HeroSlider() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-ink text-paper">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        autoplay={{ delay: 6500, disableOnInteraction: false, pauseOnMouseEnter: true }}
        pagination={{ clickable: true }}
        loop
        onSlideChange={(swiper) => setActive(swiper.realIndex)}
        className="ekota-swiper"
      >
        {slides.map((slide, index) => {
          const Art = slide.art;
          return (
            <SwiperSlide key={slide.heading} className="!bg-ink">
              <div className="mx-auto grid min-h-[560px] max-w-7xl items-center gap-8 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:pt-6">
                <motion.div
                  key={`${index}-${active}`}
                  initial={{ opacity: 0, y: 24 }}
                  animate={active === index ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                >
                  <h1 className="font-display text-[32px] font-semibold leading-[1.12] sm:text-[44px] lg:text-[50px]">
                    {slide.heading}
                  </h1>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-paper/75 sm:text-lg">
                    {slide.title}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      href={slide.cta.href}
                      className="btn border-marigold bg-marigold text-ink hover:border-marigold hover:bg-marigold/90"
                    >
                      {slide.cta.label}
                    </Link>
                    <Link
                      href="/#how-it-works"
                      className="btn btn-outline border-paper/30 text-paper hover:border-paper hover:bg-paper/10 hover:text-paper"
                    >
                      How it works
                    </Link>
                  </div>
                </motion.div>

                <motion.div
                  key={`art-${index}-${active}`}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={active === index ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
                  className="mx-auto aspect-[6/5] w-full max-w-[520px]"
                >
                  <Art />
                </motion.div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </section>
  );
}
