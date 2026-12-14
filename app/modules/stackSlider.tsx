"use client";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { useTranslations } from "next-intl";
import "swiper/css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const stackList = [
    { id: 1, name: "React", image: "/assets/img/logo/react_dark.svg" },
    { id: 2, name: "Next.js", image: "/assets/img/logo/nextjs_icon_dark.svg" },
    { id: 3, name: "TypeScript", image: "/assets/img/logo/typescript.svg" },
    { id: 4, name: "JavaScript", image: "/assets/img/logo/javascript.svg" },
    { id: 5, name: "R3F", image: "" },
    { id: 6, name: "Tailwind CSS", image: "/assets/img/logo/tailwindcss.svg" },
    { id: 7, name: "SCSS", image: "/assets/img/logo/sass.svg" },
    { id: 8, name: "HTML5", image: "/assets/img/logo/html5%20(1).svg" },
    { id: 9, name: "CSS3", image: "/assets/img/logo/css_old.svg" },
    { id: 10, name: "Blender", image: "/assets/img/logo/blender.svg" },
    { id: 11, name: "Figma", image: "/assets/img/logo/figma.svg" },
    { id: 12, name: "Git", image: "/assets/img/logo/git.svg" },
    { id: 13, name: "GitHub", image: "/assets/img/logo/github_light.svg" },
];

export default function StackSlider() {
    const t = useTranslations("home");

    useGSAP(() => {
        gsap.from(".sub-1", {
            scrollTrigger: {
                trigger: ".sub-1",
                start: "top 80%",
                toggleActions: "play none none none",
            },
            opacity: 0,
            y: 10,
            x: 0,
            duration: 1,
            delay: 0.3,
            ease: "power2.out",
        });
    });

    return (
        <section>
            <div className="stack-container mx-auto w-full px-4 lg:max-w-7xl">
                <div className="py-30">
                    <h2 className="sub-1 mb-20 text-[50px] font-semibold">{t("stack")}</h2>
                    <Swiper
                        modules={[Autoplay]}
                        slidesPerView="auto"
                        spaceBetween={100}
                        breakpoints={{
                            0: { spaceBetween: 24 },
                            751: { spaceBetween: 48 },
                            1201: { spaceBetween: 100 },
                        }}
                        loop
                        speed={3000}
                        autoplay={{
                            delay: 0,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                        }}
                    >
                        {stackList.map((item) => (
                            <SwiperSlide key={item.id} className="!w-auto">
                                <div className="flex items-center gap-3">
                                    {item.image && (
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            width={40}
                                            height={40}
                                            className="h-10 w-10 object-contain"
                                        />
                                    )}
                                    <p className="whitespace-nowrap font-semibold">{item.name}</p>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    );
}
