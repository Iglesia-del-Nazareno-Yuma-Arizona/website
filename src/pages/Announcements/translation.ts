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
                id: "christmas-dinner",
                tag: "Cena Navideña",
                dateTime: "Domingo 13 de Diciembre",
                title: "Cena Navideña",
                description:
                    "Cena Navideña de pastores Zona Yuma este domingo 13 6:00pm",
            },

            {
                id: "meeting",
                tag: "Junta Oficial",
                dateTime: "Miércoles 16 de Diciembre",
                title: "Reunión",
                description:
                    "Reunión de junta oficial Miércoles del mes en curso a las 6:00pm",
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
                id: "christmas-dinner",
                tag: "Christmas Dinner",
                dateTime: "Sunday, December the 13th",
                title: "Christmas Dinner",
                description:
                    "Christmas Dinner for Pastors in the Yuma Area this Sunday, the 13th, at 6:00 p.m.",
            },

            {
                id: "meeting",
                tag: "Official Meeting",
                dateTime: "Wednesday, December the 16th",
                title: "Meeting",
                description:
                    "Church Board meeting on Wednesday of this month at 6:00 p.m.",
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
