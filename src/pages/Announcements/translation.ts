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
                id: "thanksgiving-service",
                tag: "Pasado Domingo • 29 ",
                dateTime: "Después del culto",
                title: "Servicio de acción de gracias",
                description:
                    "Recuerde que debió haber invitado a alguien el día de hoy, ya que era con carácter evangelístico. No olvide orar por esta actividad, que todos los invitados puedan ser salvos.",
                isFeatured: true,
            },

            {
                id: "mens-ministry",
                tag: "Ministerio de Varones",
                dateTime: "Sábado 05 de Diciembre",
                title: "Primera reunión varonil",
                description:
                    "No olviden que este próximo 05 de diciembre tendremos nuestra primera reunión. Tenemos que ponernos de acuerdo a qué horas y en dónde. ¡Ánimo!",
            },

            {
                id: "womens-ministry",
                tag: "Ministerio de Damas",
                dateTime: "Sábado 12 de diciembre",
                title: "Reunión de mujeres",
                description:
                    "El sábado 12 de diciembre tendrán su primera reunión. Consulten con la hermana América para más información.",
            },
        ],
    },

    en: {
        pageTitle: "Announcements & Activities",
        items: [
            {
                id: "thanksgiving-service",
                tag: "Last Sunday • 29",
                dateTime: "After Sunday Service",
                title: "Thanksgiving Service",
                description:
                    "Remember you were encouraged to invite someone today, as this service carried an evangelistic purpose. Please pray for this gathering, that invitees would be saved.",
                isFeatured: true,
            },

            {
                id: "mens-ministry",
                tag: "Men's Ministry",
                dateTime: "Saturday, December 05",
                title: "First Men's gathering",
                description:
                    "Don't forget that this upcoming December 5th we will hold our first meeting. We will coordinate the exact time and location together. Be encouraged!",
            },

            {
                id: "womens-ministry",
                tag: "Women's Ministry",
                dateTime: "Saturday, December 12",
                title: "Ladies Fellowship Gathering",
                description:
                    "On Saturday, December 12th, the ladies will hold their first meeting. Please consult América for further information.",
            },
        ],
    },
};
