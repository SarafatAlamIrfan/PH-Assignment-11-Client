"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Avatar from "@/components/ui/Avatar";
import SectionTitle from "./SectionTitle";
import "swiper/css";
import "swiper/css/pagination";

// static feedback from early users
const testimonials = [
  {
    name: "Nusrat Jahan",
    role: "Creator, Solar pump for Char Kukri",
    photo: "https://i.ibb.co/BKF0WBpC/u-nusrat.png",
    quote:
      "We raised enough for a solar pump in six weeks. Approving every contribution myself made our neighbours trust the campaign.",
  },
  {
    name: "Tanjim Kabir",
    role: "Supporter",
    photo: "https://i.ibb.co/TxdskbDH/u-tanjim.png",
    quote:
      "I spread my free credits across three school projects. Seeing each one move from pending to approved is oddly satisfying.",
  },
  {
    name: "Riya Sen",
    role: "Creator, Street art for Dhanmondi walls",
    photo: "https://i.ibb.co/Q35cG2jT/u-riya.png",
    quote:
      "The withdrawal was simple: I asked for bKash, the admin marked it paid, and I got a notification the same day.",
  },
  {
    name: "Arif Hossain",
    role: "Supporter",
    photo: "https://i.ibb.co/dwvY3wpZ/u-arif.png",
    quote:
      "When a campaign I backed got cancelled, my credits came back automatically. That is why I keep using Ekota.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-paper py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle
          title="What our community says"
          text="Creators and supporters on why they raise money together."
        />
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{ 768: { slidesPerView: 2 }, 1100: { slidesPerView: 3 } }}
          className="testimonial-swiper !pb-12"
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.name} className="!h-auto">
              <figure className="flex h-full flex-col rounded-box bg-white p-6">
                <blockquote className="flex-1 leading-relaxed text-ink/80">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <Avatar src={item.photo} name={item.name} size="h-11 w-11" />
                  <span>
                    <span className="block font-semibold text-ink">{item.name}</span>
                    <span className="text-sm text-ink/55">{item.role}</span>
                  </span>
                </figcaption>
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
