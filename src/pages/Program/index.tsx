import { formatDate } from "../../utils/date";
import * as S from "./styles";
import { useTranslation } from "react-i18next";
import type { Paragraph } from "./components/Offering";
import BibleReading from "./components/BibleReading";
import ProgramItem from "./components/ProgramItem";
import Song from "./components/Song";
import Offering from "./components/Offering";
import Doxology from "./components/Doxology";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import Miscellaneous, { type Announcement } from "./components/Miscellaneous";
import { songs } from "./translation";
import { useEffect } from "react";
import { useBibleStore } from "../../store/useBibleStore";
import type { BibleLang } from "../../services/bibleApi";
import { isLang } from "../../i18n/types";
import { passageIds } from "./translation";

// Icons
import { icons } from "../../assets/icons/index";

const Program = () => {
    useDocumentTitle("Programa - Orden del Culto");
    const { t, i18n } = useTranslation("program");

    const getArray = <T,>(key: string): T[] => {
        const result = t(key, { returnObjects: true });
        return Array.isArray(result) ? (result as T[]) : [];
    };

    /* const has = (key: string) => i18n.exists(key, { ns: "program" }); */

    /* Number for program items */
    let count = 0;
    const next = () => String(++count).padStart(2, "0");

    /* Store */
    const passages = useBibleStore((s) => s.passages);
    const loadingKeys = useBibleStore((s) => s.loadingKeys);
    const fetchPassage = useBibleStore((s) => s.fetchPassage);

    const lang: BibleLang = isLang(i18n.resolvedLanguage)
        ? i18n.resolvedLanguage
        : "en";

    useEffect(() => {
        fetchPassage(passageIds.reading, lang);
        fetchPassage(passageIds.offering, lang);
        fetchPassage(passageIds.doxology, lang);
    }, [lang, fetchPassage]);

    const getVerses = (id: string) => passages[`${lang}:${id}`] ?? [];
    const isLoadingPassage = (id: string) =>
        Boolean(loadingKeys[`${lang}:${id}`]);

    return (
        <S.BulletinContainer className="reveal reveal-up">
            {/* Heading and metadata */}
            <S.MetadataSection>
                <S.BackBadgeLink to="/program">
                    <S.BackBadgeContent>
                        <S.BackIcon $src={icons.arrow_back} />
                        <S.BackText>{t("backButton")}</S.BackText>
                    </S.BackBadgeContent>
                </S.BackBadgeLink>

                <S.MetadataHeader>
                    <S.MainTitle>{t("mainHeading")}</S.MainTitle>

                    <S.PastorMetaRow>
                        <S.PastorIcon $src={icons.person} aria-hidden="true" />
                        <strong>{t("pastor")}</strong>
                    </S.PastorMetaRow>

                    <S.DateMetaRow>
                        <S.CalendarIcon
                            $src={icons.calendar}
                            aria-hidden="true"
                        />
                        <span>{formatDate(i18n.language)}</span>
                    </S.DateMetaRow>
                </S.MetadataHeader>
            </S.MetadataSection>

            {/* Section: Order of Worship */}
            <S.SectionWrapper>
                <S.SectionHeader>
                    <S.SectionHeaderTitle>
                        <S.SectionSubLabel>{t("liturgy")}</S.SectionSubLabel>
                        <S.SectionMainTitle>
                            {t("mainTitle")}
                        </S.SectionMainTitle>
                    </S.SectionHeaderTitle>
                </S.SectionHeader>

                <S.TimelineContainer>
                    {/* Bienvenida */}
                    <ProgramItem
                        dot="primary"
                        number={next()}
                        category="apertura / welcome"
                        title={t("welcome.title")}
                        text={t("welcome.subtitle")}
                    />

                    {/* Bible Reading */}
                    <BibleReading
                        number={next()}
                        title={t("reading.title")}
                        reference={t("reading.reference")}
                        verses={getVerses(passageIds.reading)}
                        isLoading={isLoadingPassage(passageIds.reading)}
                    />

                    {/* Coros de Alabanza */}
                    <Song
                        number={next()}
                        label={t("worship.title1")}
                        titles={songs.first}
                        note={t("greeting")}
                    />

                    {/* Testimonials */}
                    {/* <ProgramItem
                        number={next()}
                        category="Comunión / Testimonies"
                        title={t("testimony.title")}
                        text={t("testimony.subtitle")}
                    /> */}

                    {/* Pastoral Prayer */}
                    <ProgramItem
                        dot="secondary"
                        number={next()}
                        badge={t("prayer.intercession")}
                        title={t("prayer.title")}
                        text={t("prayer.subtitle")}
                    />

                    {/* Coro */}
                    <Song
                        number={next()}
                        label={t("worship.title2")}
                        titles={songs.second}
                        note={t("greeting")}
                    />

                    {/* Offerings & Tithes */}
                    <Offering
                        number={next()}
                        title={t("offering.title")}
                        reference={t("offering.subtitle")}
                        verses={getVerses(passageIds.offering)}
                        reflectionTitle={t("reflection.title")}
                        paragraphs={getArray<Paragraph>(
                            "reflection.paragraphs",
                        )}
                        isLoading={isLoadingPassage(passageIds.offering)}
                    />

                    {/* Song */}
                    <Song
                        number={next()}
                        label={t("worship.title2")}
                        titles={songs.third}
                    />

                    {/* Doxology and pastoral blessing */}
                    <Doxology
                        number={next()}
                        badgeVariant="primary"
                        badge="mensaje / sermon"
                        title={t("doxology.title")}
                        subtitle={t("doxology.subtitle")}
                        textTitle={t("doxology.titleText")}
                        text={getVerses(passageIds.doxology)}
                        isLoading={isLoadingPassage(passageIds.doxology)}
                    />

                    <Miscellaneous
                        number={next()}
                        category="actualizaciones / updates"
                        icon="campaign"
                        title={t("announcements.title")}
                        subtext={t("announcements.subtext")}
                        items={getArray<Announcement>("announcements.list")}
                        buttonText={t("announcements.buttonText")}
                    />
                </S.TimelineContainer>
            </S.SectionWrapper>
        </S.BulletinContainer>
    );
};

export default Program;
