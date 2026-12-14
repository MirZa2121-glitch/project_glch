"use client";

import Header from "../components/header"
import Footer from "../components/footer";
import { CardPortfolio } from "../components/cardItem";
import { useTranslations } from "next-intl";
import './portfolio.css';

export default function Portfolio() {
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
                                    <h1 className="page-title text-[75px] font-bold my-7">{t("portfolio")}</h1>
                                </div>
                            </div>
                            <div>
                                <CardPortfolio/>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer/>
        </>
    )
}