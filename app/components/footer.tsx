"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";

const Footer = function() {
    const t = useTranslations("footer");

    return (
        <>
            <footer className="site-footer bg-black bottom-0">
                <div className="site-footer-container w-full px-4 mx-auto lg:max-w-7xl">
                    <div className="site-footer-inner py-20">
                        <div>
                            <div className="site-footer-content flex items-center justify-between">
                                <div className="grid grid-cols-1 gap-2">
                                    <Link href="/" className="site-footer-brand text-[32px] text-white font-bold">Mirza<abbr className="text-green-500">Glitch</abbr></Link>
                                    <span className="font-light text-[14px] text-gray-500">© 2026 MirzaGlitch</span>
                                </div>
                                <div className="site-footer-nav">
                                    <Link href="/" className="text-white font-medium mx-10 hover:text-[18px] hover:text-green-500 duration-150">{t("home")}</Link>
                                    <Link href="/about" className="text-white font-medium mx-10 hover:text-[18px] hover:text-green-500 duration-150">{t("about")}</Link>
                                    <Link href="/games" className="text-white font-medium mx-10 hover:text-[18px] hover:text-green-500 duration-150">{t("games")}</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Footer;