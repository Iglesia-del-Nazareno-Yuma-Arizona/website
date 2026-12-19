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
