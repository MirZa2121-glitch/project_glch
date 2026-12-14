"use client";

import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import { useTranslations } from "next-intl";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const DudyCanvas = dynamic(() => import("../modules/3D"), {
    ssr: false,
});

const StackSlider = dynamic(() => import("../modules/stackSlider"), {
    ssr: false,
});

export const Intro = function() {
    const t = useTranslations("home");
    const [isModelReady, setIsModelReady] = useState(false);
    const handleModelReady = useCallback(() => setIsModelReady(true), []);

    useGSAP(() => {
        gsap.from(".text-1", {
            scrollTrigger: {
                trigger: ".text-1",
                start: "top 80%",
                toggleActions: "play none none none",
            },
            opacity: 0,
            y: 0,
            x: -100,
            duration: 5,
            delay: 1,
            ease: "power2.out",
        });

        gsap.from(".text-2", {
            scrollTrigger: {
                trigger: ".text-2",
                start: "top 80%",
                toggleActions: "play none none none",
            },
            opacity: 0,
            y: 0,
            x: 100,
            duration: 7,
            delay: 1.3,
            ease: "power2.out",
        });
    });

    return (
        <>
            <section className="intro home-hero relative min-h-[calc(140dvh-10rem)] overflow-hidden">
                <div
                    className={`hero-model pointer-events-none top-20 absolute bottom-0 left-[calc(50%+2rem)] z-10 h-[110vh] w-[min(46vw,28rem)] min-w-600 -translate-x-1/2 transition-[opacity,translate] duration-1000 ease-out ${isModelReady ? "hero-model-ready" : "hero-model-loading"}`}
                    aria-hidden="true"
                >
                    <DudyCanvas onReady={handleModelReady}/>
                </div>
                <div className="w-full px-4 mx-auto lg:max-w-7xl">
                    <div className="hero-inner pt-30">
                        <div className="flex justify-center">
                            <div className="hero-title-grid relative mx-auto">
                                <h2 className="hero-title hero-title-frontend text-1 relative z-0 mr-100 text-[170px] font-bold">{t("frontend")}</h2>
                                <h2 className="hero-title hero-title-uiux text-2 relative z-0 ml-180 text-[150px] font-bold">{t("uiux")}</h2>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export const Stack = function() {
    return <StackSlider />;
};

export const Plug = function() {
    const t = useTranslations("home");

    useGSAP(() => {
        gsap.from(".sub_text-1", {
            scrollTrigger: {
                trigger: ".sub_text-1",
                start: "top 80%",
                toggleActions: "play none none none",
            },
            opacity: 0,
            y: 0,
            x: -100,
            duration: 5,
            delay: 1,
            ease: "power2.out",
        })

        gsap.from(".sub_text-2", {
            scrollTrigger: {
                trigger: ".sub_text-2",
                start: "top 80%",
                toggleActions: "play none none none",
            },
            opacity: 0,
            y: 0,
            x: 100,
            duration: 7,
            delay: 1.2,
            ease: "power2.out",
        })

        gsap.from(".sub_text-3", {
            scrollTrigger: {
                trigger: ".sub_text-3",
                start: "top 80%",
                toggleActions: "play none none none",
            },
            opacity: 0,
            y: 0,
            x: -100,
            duration: 8,
            delay: 1.5,
            ease: "power2.out",
        })

        gsap.from(".sub_text-4", {
            scrollTrigger: {
                trigger: ".sub_text-4",
                start: "top 80%",
                toggleActions: "play none none none",
            },
            opacity: 0,
            y: 0,
            x: 100,
            duration: 9,
            delay: 1.8,
            ease: "power2.out",
        })

        gsap.from(".sub_text-5", {
            scrollTrigger: {
                trigger: ".sub_text-5",
                start: "top 80%",
                toggleActions: "play none none none",
            },
            opacity: 0,
            y: 0,
            x: -100,
            duration: 10,
            delay: 2.1,
            ease: "power2.out",
        })

        gsap.from(".black-bg", {
            scrollTrigger: {
                trigger: ".black-bg",
                start: "top 80%",
                toggleActions: "play none none none",
            },
            opacity: 0,
            y: 0,
            x: 0,
            duration: 3,
            delay: 2,
            ease: "power2.out",
        })
    })

    return (
        <>
            <section className="plugin-section">
                <div className="w-full px-4 mx-auto lg:max-w-7xl">
                    <div className="plugin-section-inner py-40">
                        <div className="plugin-content flex justify-between gap-20 relative">
                            <div className="plugin-slogan w-[500px]">
                                <h2 className="plugin-word sub_text-1 text-[100px] font-bold leading-[120px] text-black">{t("dont")}</h2>
                                <h2 className="plugin-word plugin-word-offset-1 sub_text-2 text-[100px] font-bold leading-[120px] text-[#8500CD] ml-[100px]">{t("sleep")}</h2>
                                <h2 className="plugin-word sub_text-3 text-[100px] font-bold leading-[120px] text-black">{t("on")}</h2>
                                <h2 className="plugin-word plugin-word-offset-2 sub_text-4 text-[100px] font-bold leading-[120px] text-black ml-[130px]">{t("my")}</h2>
                                <h2 className="plugin-word sub_text-5 text-[100px] font-bold leading-[120px] text-black">{t("plugin")}</h2>
                            </div>
                            <div>
                                <div className="plugin-art black-bg w-[450px] py-40 flex items-center justify-center rounded-[30px] mt-30 bg-black">
                                    <span className="text-[100px] text-white font-bold"><abbr className="text-[#8500CD]">E</abbr> - BG</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}