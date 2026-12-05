import { useTranslation } from "react-i18next";
import * as S from "./styles";
import AnnouncementCard from "./AnnouncementCard";
import type { AnnouncementItem } from "./translation";
import { announcementsTranslations } from "./translation";
import { formatDate } from "../../utils/date";

export default function Announcements() {
    const { t, i18n } = useTranslation();

    const lang = i18n.language?.startsWith("en") ? "en" : "es";
    const fallback = announcementsTranslations[lang];

    const translatedItems = t("announcements.items", {
        returnObjects: true,
        defaultValue: fallback.items,
    });

    const items = Array.isArray(translatedItems)
        ? (translatedItems as AnnouncementItem[])
        : fallback.items;

    return (
        <S.PageArticle className="reveal reveal-up">
            <S.TitleSection>
                <S.Eyebrow>{formatDate(i18n.language)} • Yuma, AZ</S.Eyebrow>
                <S.PageHeading>
                    {t("announcemets.pageTitle", {
                        defaultValue: fallback.pageTitle,
                    })}
                </S.PageHeading>
            </S.TitleSection>

            <S.AnnouncementsListSection>
                <AnnouncementCard items={items} />
            </S.AnnouncementsListSection>
        </S.PageArticle>
    );
}
