"use client";

import Header from "../components/header"
import Footer from "../components/footer"
import { JustImage } from "../components/cardItem"
import { useTranslations } from "next-intl";
import Image from "next/image";

import "./about.css"

export default function About() {
    const t = useTranslations("about");
    const theTextInSt = [
        t("stepOne"),
        t("stepTwo"),
        t("stepThree"),
        t("stepFour"),
    ];

    return (
        <>
        <Header/>
            <main className="main about-page">
                <section>
                    <div className="about-page-container w-full px-4 mx-auto lg:max-w-7xl">
                        <div className="about-page-content py-40">
                            <div>
                                <div>
                                    <div className="about-intro flex justify-between">
                                        <div className="about-intro-copy w-150 my-20">
                                            <article className="about-title text-[75px] font-bold my-7">{t("title")}</article>
                                            <p className="about-body text-[18px] font-medium leading-[40px]">{t("introduction")}</p>
                                        </div>
                                        <div className="about-showcase">
                                            <JustImage />
                                        </div>
                                    </div>
                                    <div className="about-process w-190 my-20">
                                        <article className="about-section-title text-[65px] font-bold my-10">{t("processTitle")}</article>
                                        <p className="about-body text-[18px] font-medium leading-[40px]">{t("processDescription")}</p>
                                        <p className="about-body text-[18px] font-medium leading-[40px] my-7">{t("processIntro")}</p>
                                        <div className="about-process-steps grid grid-cols-1">
                                            {theTextInSt.map((text, index) => (
                                                <span key={index} className="py-4">
                                                    <abbr className="font-bold text-[20px] pr-5">{index + 1}.</abbr>
                                                    {text}
                                                </span>
                                            ))}
                                        </div>
                                        <div className="about-process-images flex items-center gap-10 mt-10">
                                            <div className="about-process-image w-135">
                                                <Image src="/assets/img/details/code-projess.png" alt={t("codeImage")} width={1917} height={1025} sizes="(max-width: 750px) 100vw, (max-width: 1200px) 50vw, 540px" className="h-auto w-full"/>
                                            </div>
                                            <div className="about-process-image w-135">
                                                <Image src="/assets/img/details/figma-projess.png" alt={t("figmaImage")} width={1912} height={1077} sizes="(max-width: 750px) 100vw, (max-width: 1200px) 50vw, 540px" className="h-auto w-full"/>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="about-three-d w-190 my-20">
                                        <div>
                                            <article className="about-title text-[75px] font-bold my-7">{t("threeDTitle")}</article>
                                            <p className="about-body text-[18px] font-medium leading-[40px]">{t("threeDDescription")}</p>
                                        </div>
                                        <Image src="/assets/img/details/star-ship.png" alt={t("spaceshipImage")} width={1535} height={862} sizes="(max-width: 750px) 100vw, (max-width: 1200px) 90vw, 760px" className="about-ship my-20 h-auto w-full"/>
                                    </div>  
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer/>
        </>
    )
}