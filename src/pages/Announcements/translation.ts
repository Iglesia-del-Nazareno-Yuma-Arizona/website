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
                dateTime: "Hoy",
                title: "Servicio Navideño",
                description:
                    "Bienvenido al servicio de navidad del día de hoy. Recuerde que debió haber traído un invitado. Habrá un convivio al terminar el servicio.",
            },

            {
                id: "new-year",
                tag: "Año Nuevo",
                dateTime: "Domingo 27 de Diciembre",
                title: "Servicio de año nuevo",
                description:
                    "El Domingo 27 tendremos nuestro Servicio de Año Nuevo por la mañana.",
            },
        ],
    },

    en: {
        pageTitle: "Announcements & Activities",
        items: [
            {
                id: "christmas",
                tag: "Christmas",
                dateTime: "Today",
                title: "Christmas Service",
                description:
                    "Welcome to today's Christmas service. Please remember that you were supposed to bring a guest. There will be a reception after the service.",
            },

            {
                id: "new-year",
                tag: "New Year",
                dateTime: "Sunday December 27",
                title: "New Year Service",
                description:
                    "On Sunday the 27th, we will hold our New Year's Service in the morning.",
            },
        ],
    },
};
