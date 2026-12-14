"use client";

import Header from "../components/header";
import Footer from "../components/footer";
import { GamesCard } from "../components/cardItem";
import { useTranslations } from "next-intl";
import './game.css';

export default function Games() {
    const t = useTranslations("pages");

    return (
        <>
            <Header/>
            <main className="main">
                <section>
                    <div className="page-container w-full px-4 mx-auto lg:max-w-7xl">
                        <div className="page-content py-30">
                            <div>
                                <div>
                                    <h2 className="page-title text-[75px] font-bold my-7">{t("games")}</h2>
                                </div>
                                <div>
                                    <GamesCard/>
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