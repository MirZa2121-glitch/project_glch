"use client";

import { NextIntlClientProvider } from "next-intl";
import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { messages, type Locale } from "./messages";

type LocaleContextValue = {
    locale: Locale;
    setLocale: (locale: Locale) => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);
const languageChangeEvent = "site-language-change";

function isLocale(value: string | null): value is Locale {
    return value === "en" || value === "ru" || value === "sv";
}

function getLocaleSnapshot(): Locale {
    const savedLocale = window.localStorage.getItem("site-language");
    return isLocale(savedLocale) ? savedLocale : "en";
}

function subscribeToLocale(callback: () => void) {
    window.addEventListener("storage", callback);
    window.addEventListener(languageChangeEvent, callback);

    return () => {
        window.removeEventListener("storage", callback);
        window.removeEventListener(languageChangeEvent, callback);
    };
}

export function IntlProvider({ children }: { children: ReactNode }) {
    const locale = useSyncExternalStore<Locale>(subscribeToLocale, getLocaleSnapshot, () => "en");

    useEffect(() => {
        document.documentElement.lang = locale;
    }, [locale]);

    const setLocale = (newLocale: Locale) => {
        window.localStorage.setItem("site-language", newLocale);
        window.dispatchEvent(new Event(languageChangeEvent));
    };

    return (
        <LocaleContext.Provider value={{ locale, setLocale }}>
            <NextIntlClientProvider locale={locale} messages={messages[locale]}>
                {children}
            </NextIntlClientProvider>
        </LocaleContext.Provider>
    );
}

export function useLocaleSettings() {
    const context = useContext(LocaleContext);
    if (!context) {
        throw new Error("useLocaleSettings must be used inside IntlProvider");
    }

    return context;
}
