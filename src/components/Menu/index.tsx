import { useEffect, useState } from "react";
/* import { useTransition } from "react-i18next"; */
import * as S from "./styles";

// Icons
import programIcon from "../../assets/program_icon.svg";
import notificationIcon from "../../assets/notification.svg";
import homeIcon from "../../assets/home_icon.svg";
import addIcon from "../../assets/plus_icon.svg";
/* import translateIcon from "../../assets/translate_icon.svg"; */

// Link Paths
const links = [
    { to: "/program", icon: programIcon, label: "Programa" },
    { to: "/announcements", icon: notificationIcon, label: "Anuncios" },
    { to: "/", icon: homeIcon, label: "Inicio" },
];

export default function FloatingMenu() {
    const [open, setOpen] = useState(false);

    /* const {i18n } = useTrans(); */

    const close = () => setOpen(false);

    /* const nextLang = i18n.language.startsWith("es") ? "en" : "es"; */

    // Escapes closes the menu
    useEffect(() => {
        if (!open) return;

        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false);
        };

        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    return (
        <S.Wrapper aria-label="Menú de acciones rápidas">
            <S.Trigger
                type="button"
                $open={open}
                aria-expanded={open}
                onClick={() => setOpen((o) => !o)}
            >
                <S.ToggleIcon $open={open} aria-hidden="true">
                    <S.Icon $src={addIcon} $size={20} />
                </S.ToggleIcon>
                Menú
            </S.Trigger>

            {links.map(({ to, icon, label }, i) => (
                <S.OptionLink
                    key={to}
                    to={to}
                    $open={open}
                    $index={i}
                    onClick={close}
                >
                    <S.Icon $src={icon} aria-hidden="true" />
                    <span>{label}</span>
                </S.OptionLink>
            ))}

            {/* Chnages language, not true, so it stays a button */}
            {/* <S.OptionButton type="button" $open={open} $index={links.length} onClick={() => {
                i18n.changeLanguage(nextLang);
                close();
            }}>
            <S.Icon $src={translateIcon} aria-hidden="true" />
            <span translate="no">English / Español</span>
            </S.OptionButton> */}
        </S.Wrapper>
    );
}
