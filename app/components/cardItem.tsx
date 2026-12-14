"use client";

import { gamesCardArray, portfolioItems } from "../modules/array"
import { useTranslations } from "next-intl";
import Image from "next/image";

export const JustImage = function() {
    const t = useTranslations("cards");

    return (
        <>
            <div className="about-showcase-art rotate-[15deg]">
                <div className="art-1 w-15 h-15 bg-red-600 flex items-center justify-center rounded-full z-10">
                    <div className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-700 z-20">
                        <div className="w-3 h-3 flex items-center justify-center rounded-full bg-red-600"></div>
                    </div>
                </div>
                <div className="project-showcase-card w-100 py-3 bg-gray-300 text-center border-2 rounded-[7px] border-gray-500 z-0">
                    <div className="flex gap-10 justify-center py-5">
                       <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center"></div>
                       <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center"></div>
                       <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center"></div>
                    </div>
                    <div className="">
                        <Image
                            src="/assets/img/details/Architect.png"
                            alt={t("preview", { name: "Architect" })}
                            width={1907}
                            height={1075}
                            sizes="(max-width: 450px) 88vw, 400px"
                            className="project-showcase-image h-auto w-full"
                        />
                        <h3 className="font-bold text-[20px] my-10">{t("bestProject")}</h3>
                    </div>
                </div>
            </div>
        </>
    )
}

export const CardPortfolio = function() {
    const t = useTranslations("cards");

    return (
        <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <div className="project-card-grid grid grid-cols-1 gap-6">
                {portfolioItems.map((itemsCard) => (
                    <article
                        key={itemsCard.id}
                        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                        <div className="aspect-video overflow-hidden bg-slate-100">
                            <Image
                                src={itemsCard.IMG}
                                alt={t("preview", { name: itemsCard.name })}
                                width={1280}
                                height={720}
                                sizes="(max-width: 450px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                            />
                        </div>
                        <div className="flex flex-1 flex-col p-5 sm:p-6">
                            <h3 className="text-xl font-bold tracking-tight text-slate-900">
                                {itemsCard.name}
                            </h3>
                            <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
                                {t(itemsCard.id === 1 ? "architectDescription" : itemsCard.id === 2 ? "lighterDescription" : "infinityDescription")}
                            </p>
                            <div className="mt-5">
                                {itemsCard.btn1.map((button) => (
                                    <div key={button.href1} className="flex gap-4">
                                        <a
                                            key={button.href1}
                                            href={button.href1}
                                            className="inline-flex items-center gap-2 rounded-lg bg-transparent border-2 border-black px-3 py-2.5 text-sm font-semibold text-back transition hover:bg-black hover:text-amber-50">
                                            <Image src={button.btnIMG1} alt="" width={16} height={16} className="h-4 w-4 object-contain" />
                                            <span>{t("viewGithub")}</span>
                                        </a>
                                        {itemsCard.btn2.map((button2) => (
                                            <a
                                                key={button2.href2}
                                                href={button2.href2}
                                                className="inline-flex items-center gap-2 rounded-lg bg-transparent border-2 border-black px-3 py-2.5 text-sm font-semibold text-back transition hover:bg-black hover:text-amber-50">
                                                <Image src={button2.btnIMG2} alt="" width={16} height={16} className="h-4 w-4 object-contain" />
                                                <span>{t("viewWebsite")}</span>
                                            </a>
                                        ))}
                                    </div>
                                ))}
                            </div>
                            <div className="mt-5 flex flex-wrap gap-2">
                                {itemsCard.tag.map((tags) => (
                                    <span
                                        key={`${itemsCard.id}-${tags}`}
                                        className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 ring-1 ring-inset ring-blue-200"
                                    >
                                        {tags}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    )
}

export const GamesCard = function() {
    const t = useTranslations("cards");

    return (
        <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <div className="project-card-grid grid grid-cols-1 gap-6">
                {gamesCardArray.map((itemsCard) => (
                    <article
                        key={itemsCard.id}
                        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                        <div className="aspect-video overflow-hidden bg-slate-100">
                            <Image
                                src={itemsCard.IMG}
                                alt={t("preview", { name: itemsCard.name })}
                                width={1280}
                                height={720}
                                sizes="(max-width: 450px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                            />
                        </div>
                        <div className="flex flex-1 flex-col p-5 sm:p-6">
                            <h3 className="text-xl font-bold tracking-tight text-slate-900">
                                {itemsCard.name}
                            </h3>
                            <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
                                {t("lighterDescription")}
                            </p>
                            <div className="mt-5">
                                {itemsCard.btn1.map((button) => (
                                    <div key={button.href1} className="flex gap-4">
                                        <a
                                            href={button.href1}
                                            className="inline-flex items-center gap-2 rounded-lg border-2 border-black bg-transparent px-3 py-2.5 text-sm font-semibold text-back transition hover:bg-black hover:text-amber-50"
                                        >
                                            <Image src={button.btnIMG1} alt="" width={16} height={16} className="h-4 w-4 object-contain" />
                                            <span>{t("viewGithub")}</span>
                                        </a>
                                        {itemsCard.btn2.map((button2) => (
                                            <a
                                                key={button2.href2}
                                                href={button2.href2}
                                                className="inline-flex items-center gap-2 rounded-lg border-2 border-black bg-transparent px-3 py-2.5 text-sm font-semibold text-back transition hover:bg-black hover:text-amber-50"
                                            >
                                                <Image src={button2.btnIMG2} alt="" width={16} height={16} className="h-4 w-4 object-contain" />
                                                <span>{t("viewWebsite")}</span>
                                            </a>
                                        ))}
                                    </div>
                                ))}
                            </div>
                            <div className="mt-5 flex flex-wrap gap-2">
                                {itemsCard.tag.map((tag) => (
                                    <span
                                        key={`${itemsCard.id}-${tag}`}
                                        className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 ring-1 ring-inset ring-blue-200"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    )
}