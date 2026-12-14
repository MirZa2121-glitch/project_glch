"use client";

import { useTranslations } from "next-intl";
import { useLocaleSettings } from "./intlProvider";
import type { Locale } from "./messages";

export type SettingKey = "language" | "skins" | "version";

export const settingNav: { id: number; name: SettingKey; IMG: string }[] = [
    { id: 1, name: "language", IMG: "/assets/img/icon/display_setting.svg" },
    { id: 2, name: "skins", IMG: "/assets/img/icon/skins.svg" },
    { id: 3, name: "version", IMG: "/assets/img/icon/version.svg" },
];

const languages: { id: Locale; name: string }[] = [
    { id: "en", name: "English" },
    { id: "ru", name: "Русский" },
    { id: "sv", name: "Svenska" },
];

type SettingsModalProps = {
    setting: SettingKey | null;
    onClose: () => void;
};

export function SettingsModal({ setting, onClose }: SettingsModalProps) {
    const t = useTranslations("settings");
    const a11y = useTranslations("accessibility");
    const { locale, setLocale } = useLocaleSettings();

    if (!setting) {
        return null;
    }

    const title = setting === "language"
        ? t("languageTitle")
        : setting === "skins"
            ? t("skinsTitle")
            : t("versionTitle");
    const description = setting === "language"
        ? t("languageDescription")
        : setting === "skins"
            ? t("skinsDescription")
            : t("versionDescription");

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
            onClick={onClose}
        >
            <section
                role="dialog"
                aria-modal="true"
                aria-labelledby="setting-modal-title"
                className="w-full max-w-md rounded-2xl bg-white p-6 text-zinc-900 shadow-xl"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="mb-5 flex items-center justify-between">
                    <h2 id="setting-modal-title" className="text-2xl font-bold">
                        {title}
                    </h2>
                    <button
                        type="button"
                        className="cursor-pointer rounded-lg px-3 py-2 hover:bg-zinc-100"
                        aria-label={a11y("close")}
                        onClick={onClose}
                    >
                        ×
                    </button>
                </div>
                <p className="mb-5 text-zinc-600">{description}</p>
                {setting === "language" && (
                    <div className="grid gap-3">
                        {languages.map((language) => (
                            <button
                                key={language.id}
                                type="button"
                                aria-pressed={locale === language.id}
                                className={`rounded-lg border px-4 py-3 text-left transition hover:border-black ${locale === language.id ? "border-black bg-zinc-100 font-semibold" : "border-zinc-200"}`}
                                onClick={() => setLocale(language.id)}
                            >
                                {language.name}
                            </button>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}
