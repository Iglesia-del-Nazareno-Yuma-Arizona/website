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
                id: "womens-ministry",
                tag: "Ministerio de Damas",
                dateTime: "Sábado 12 de diciembre",
                title: "Reunión de mujeres",
                description:
                    "El sábado 12 de diciembre tendrán su primera reunión. Consulten con la hermana América para más información.",
            },
            {
                id: "christmas",
                tag: "Navidad",
                dateTime: "Domingo 20 de Diciembre",
                title: "Servicio Navideño",
                description:
                    "Este Domingo 20 tendremos nuestro Servicio Navideño. Será de traje… y de traje a un invitado también",
            },
        ],
    },

    en: {
        pageTitle: "Announcements & Activities",
        items: [
            {
                id: "womens-ministry",
                tag: "Women's Ministry",
                dateTime: "Saturday, December 12",
                title: "Ladies Fellowship Gathering",
                description:
                    "On Saturday, December 12th, the ladies will hold their first meeting. Please consult América for further information.",
            },
            {
                id: "christmas",
                tag: "Christmas",
                dateTime: "Saturday, December 20",
                title: "Christmas Service",
                description:
                    "On Sunday, the 20th of this month, we will hold our Christmas Service. Please bring food and a guest as well.",
            },
        ],
    },
};
