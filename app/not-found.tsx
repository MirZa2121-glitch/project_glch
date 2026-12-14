"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useTranslations } from "next-intl";

const NotFoundCanvas = dynamic(
    () => import("./modules/3D").then((module) => module.NotFoundCanvas),
    { ssr: false }
);

export default function NotFound404() {
    const t = useTranslations("notFound");

    return (
        <section className="not_found not-found-page relative flex min-h-dvh items-center justify-center overflow-hidden">
            <div className="not-found-content mx-auto flex items-center justify-center gap-8 px-4 lg:max-w-7xl ">
                <div className="relative">
                    <div className="not-found-model pointer-events-none absolute left-80 top-10 z-20 h-[33rem] w-[47rem] -translate-x-1/2 -translate-y-1/2">
                        <NotFoundCanvas />
                    </div>
                </div>
                <h2 className="not-found-code relative z-0 text-[355px] font-bold pl-50">404</h2>
                <div className="not-found-message">
                    <p className="relative z-0 text-[20px] font-bold">
                        {t("message")}
                    </p>
                    <Link href="/" className="w-[190px] h-[60px] bg-black text-[18px] border-2 rounded-2xl flex items-center justify-center text-white border-black mt-10">{t("back")}</Link>
                </div>
            </div>
        </section>
    );
}
