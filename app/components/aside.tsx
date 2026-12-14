"use client";

import Link from "next/link";
import { useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { settingNav, SettingsModal, type SettingKey } from "../modules/settings";

export function LeftAside() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeSetting, setActiveSetting] = useState<SettingKey | null>(null);
    const t = useTranslations("settings");
    const a11y = useTranslations("accessibility");

    return (
        <>
            <button
                type="button"
                className="cursor-pointer hover:rotate-[50deg] duration-150"
                aria-label={a11y("openSettings")}
                aria-expanded={isOpen}
                onClick={() => setIsOpen(true)}
            >
                <Image src="/assets/img/icon/setting.svg" alt="" width={52} height={52} className="h-13 w-13"/>
            </button>

            <aside
                className={`left-settings-panel fixed left-0 top-0 z-40 box-border h-dvh border-r border-zinc-800 bg-zinc-900 p-5 text-zinc-100 transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
                aria-label={a11y("settingsPanel")}
            >
                <div className="flex min-h-10 items-center justify-between text-sm font-semibold tracking-wide">
                    <button
                        type="button"
                        className="mx-20 my-5 cursor-pointer hover:rotate-[-45deg] duration-150"
                        aria-label={a11y("close")}
                        onClick={() => {
                            setIsOpen(false);
                            setActiveSetting(null);
                        }}
                    >
                        <Image src="/assets/img/icon/closed.svg" alt="" width={40} height={40} className="h-10 w-10"/>
                    </button>
                </div>
                <nav aria-label={a11y("settingsPanel")}>
                    <ul className="mt-8 grid gap-4">
                        {settingNav.map((item) => (
                            <li key={item.id}>
                                <button
                                    type="button"
                                    className="flex w-full cursor-pointer items-center gap-4 rounded-lg px-4 py-3 text-left hover:bg-zinc-800"
                                    onClick={() => setActiveSetting(item.name)}
                                >
                                    <Image src={item.IMG} alt="" width={24} height={24} className="h-6 w-6"/>
                                    <span>{t(item.name)}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>
            </aside>
            <SettingsModal setting={activeSetting} onClose={() => setActiveSetting(null)} />
        </>
    );
}

export function RightAside() {
    const [isOpen, setIsOpen] = useState(false);
    const t = useTranslations("navigation");
    const a11y = useTranslations("accessibility");

    const nav = [
        {id: 1, name: "home", href: "/"},
        {id: 2, name: "about", href: "/about"},
        {id: 3, name: "portfolio", href: "/portfolio"},
        {id: 4, name: "games", href: "/games"},
        {id: 5, name: "notFound", href: "/404"},
    ] as const;

    return (
        <>
            <button
                type="button"
                className="cursor-pointer hover:-mt-5 hover:rotate-[5deg] duration-150"
                aria-label={a11y("openNavigation")}
                aria-expanded={isOpen}
                onClick={() => setIsOpen(true)}
            >
                <Image src="/assets/img/icon/map.svg" alt="" width={52} height={52} className="h-13 w-13"/>
            </button>

            <aside
                className={`right-navigation-panel fixed right-0 top-0 z-40 box-border h-dvh w-[min(18rem,calc(100vw-3rem))] border-l border-zinc-800 bg-zinc-900 p-5 text-zinc-100 transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? "translate-x-0" : "translate-x-full"}`}
                aria-label={a11y("navigationPanel")}
            >
                <div className="min-h-10 items-center ml-7 justify-between text-sm font-semibold tracking-wide">
                    <button
                        type="button"
                        className="mx-20 my-5 cursor-pointer hover:rotate-[45deg] duration-150"
                        aria-label={a11y("close")}
                        onClick={() => setIsOpen(false)}
                    >
                        <Image src="/assets/img/icon/closed.svg" alt="" width={40} height={40} className="h-10 w-10"/>
                    </button>

                    <div>
                        <div>
                            <nav>
                                <ul>
                                    {nav.map((items) => (
                                        <li className="my-10" key={items.id}>
                                            <Link 
                                            href={items.href}
                                            className="hover:text-green-500 hover:pl-5 duration-150 text-[18px] font-medium">{t(items.name)}</Link>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
}