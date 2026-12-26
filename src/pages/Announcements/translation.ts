export interface AnnouncementItem {
    id: string;
    tag: string;
    dateTime: string;
    title: string;
    description: string;
    isFeatured?: boolean;
}

export interface AnnouncementsTranslation {
    pageTitle: string;
    items: AnnouncementItem[];
}

export const announcementsTranslations: {
    es: AnnouncementsTranslation;
    en: AnnouncementsTranslation;
} = {
    es: {
        pageTitle: "Avisos y Actividades",
        items: [
            {
                id: "ladies",
                tag: "Ladies",
                dateTime: "Sábado 30 enero",
                title: "Reunión",
                description:
                    "Reunión de Damas (será hasta el próximo año) sábado 30 de enero.",
            },

            {
                id: "lectures",
                tag: "Clases",
                dateTime: "",
                title: "Escuela Dominical",
                description:
                    "Recuerden que pronto estaremos tomando clases con nuestro hermano Perez de disciplinas espirituales y también estaremos iniciando con nuestro plan de lectura  Bíblica para el año.",
            },
        ],
    },

    en: {
        pageTitle: "Announcements & Activities",
        items: [
            {
                id: "ladies",
                tag: "Ladies",
                dateTime: "Saturday January 30th",
                title: "Meeting",
                description:
                    "Ladies' Meeting (postponed until next year) Saturday, January 30.",
            },

            {
                id: "lectures",
                tag: "classes",
                dateTime: "",
                title: "Sunday School",
                description:
                    "Remember that we'll soon be taking classes with our brother Perez on spiritual disciplines, and we'll also be starting our Bible reading plan for the year.",
            },
        ],
    },
};
