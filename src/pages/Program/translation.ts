export const es = {
    backButton: "Go back to language selection",

    mainHeading: "Programa del Culto Dominical",

    pastor: "Roberto Rodríguez Albavera, Pastor",

    liturgy: "liturgia dominical",

    mainTitle: "Orden del Culto – Adviento",

    welcome: {
        title: "Bienvenida",
        subtitle: "Cordial saludo a la congregación y a las visitas.",
    },

    reading: {
        title: "Lectura Bíblica",
        reference: "Lucas 1:26–38",
    },

    reading2: {
        title: "Pasaje",
        reference: "Salmo 117",
        verses: [
            {
                n: 1,
                text: "Alabad a Jehová, naciones todas; Pueblos todos, alabadle.",
            },

            {
                n: 2,
                text: "Y la fidelidad de Jehová es para siempre. Aleluya.",
            },
        ],
    },

    worship: {
        title1: "Coros de Alabanza",
        title2: "Coro",
    },

    greeting: "Tiempo de saludarse",

    testimony: {
        title: "Testimonios",
        subtitle: "Espacio para compartir las maravillas y fidelidad de Dios.",
    },

    prayer: {
        intercession: "intercesión",
        title: "Oración Pastoral",
        subtitle: "Motivos y peticiones de oración.",
    },

    offering: {
        title: "Presentación de Diezmos y ofrendas",
        subtitle: "Efesios 5:1–2",
        parishioner: "",
    },

    reflection: {
        title: "meditación pastoral",
        paragraphs: [
            {
                id: 1,
                paragraph:
                    "La ofrenda es una muestra de amor y nos recuerda lo que Cristo hizo por toda la humanidad. Él ofrendó su vida por amor a nosotros y su ofrenda fue un sacrificio fragante para Dios. ¿Es nuestra ofrenda un sacrificio fragante para nuestro Padre celestial? ¿Estamos dispuestos a dar de forma sacrificial en respuesta al inmenso amor que Dios nos ha mostrado? Examinemos nuestros corazones y ofrendemos en respuesta al gran amor de Dios.",
            },

            {
                id: 2,
                paragraph: "",
            },
        ],
    },

    special: "",

    doxology: {
        tag: "mensaje & doxología",
        title: "Sermón",
        subtitle: "Roberto Rodríguez Albavera, Pastor",
        titleText: "doxología de bendición • 1 Juan 5:10–12",
    },

    communion: {
        title: "Santa Cena y Bendición pastoral",
        scriptureReference: "",
        verses: "",
    },

    announcements: {
        title: "Avisos",
        subtext: "actividades y reuniones próximas",
        buttonText: "Presione para más detalles",
        list: [
            {
                id: 3,
                icon: "faith_hands",
                leadBold: "Promesas de Fe",
            },

            {
                id: 4,
                icon: "christmas",
                leadBold: "Navidad:",
                leadText: "Servicio Navideño",
                details: "Habrá convivio al terminar el servicio.",
            },

            {
                id: 5,
                icon: "celebration",
                leadBold: "Fin de año:",
                leadText: "Servicio de año nuevo",
                details: "",
            },
        ],
    },

    gathering: {
        title: "Convivio",
        text: "Todos invitatos, Todos bienvenidos",
    },
};

export const en = {
    backButton: "Volver a la selección de idioma",

    mainHeading: "Sunday Service Program",

    pastor: "Pastor Roberto Rodríguez Albavera",

    liturgy: "Sunday Liturgy",

    mainTitle: "Order of Worship – Advent",

    welcome: {
        title: "Welcome",
        subtitle: "Warm greetings to the congregation and our visitors.",
    },

    reading: {
        title: "Bible Reading",
        reference: "Luke 1:26–38",
    },

    reading2: {
        title: "Passage",
        reference: "Psalm 117",
        verses: [
            {
                n: 1,
                text: "Praise the Lord, all nations! Extol him, all peoples!",
            },

            {
                n: 2,
                text: "For great is his steadfast love toward us, and the faithfulness of the Lord endures forever. Praise the Lord!",
            },
        ],
    },

    worship: {
        title1: "Hymns of Praise",
        title2: "Song",
    },

    greeting: "Time to greet each other",

    testimony: {
        title: "Testimonials",
        subtitle: "A space to share God's wonders and faithfulness.",
    },

    prayer: {
        intercession: "intercession",
        title: "Pastoral Prayer",
        subtitle: "Prayer requests and motives.",
    },

    offering: {
        title: "Tithes and Offerings",
        subtitle: "Ephesians 5:1–2",
        parishioner: "",
    },

    reflection: {
        title: "pastoral reflection",
        paragraphs: [
            {
                id: 1,
                paragraph:
                    "An offering is a sign of love and reminds us of what Christ did for all humanity. He gave His life out of love for us, and His offering was a pleasing sacrifice to God. Is our offering a pleasing sacrifice to our heavenly Father? Are we willing to give sacrificially in response to the immense love God has shown us? Let us examine our hearts and give in response to God’s great love.",
            },
            {
                id: 2,
                paragraph: "",
            },
        ],
    },

    special: "",

    doxology: {
        tag: "message & doxology",
        title: "Sermon",
        subtitle: "Pastor Roberto Rodríguez Albavera",
        titleText: "doxology of blessing • 1 John 5:10–12",
    },
    communion: {
        title: "Communion and Pastoral Blessing",
        scriptureReference: "",
        verses: "",
    },

    announcements: {
        title: "Announcements",
        subtext: "upcoming activities and meetings",
        buttonText: "Tap here for details",
        list: [
            {
                id: 3,
                icon: "faith_hands",
                leadBold: "Promises of Faith",
            },

            {
                id: 4,
                icon: "christmas",
                leadBold: "Christmas:",
                leadText: "Holiday Service",
                details: "",
            },

            {
                id: 5,
                icon: "celebration",
                leadBold: "New Year:",
                leadText: "Celebration Service",
                details: "",
            },
        ],
    },

    gathering: {
        title: "Get Together",
        text: "Everyone invited, Everyone Welcome",
    },
};

type Songs = { first: string[]; second: string[]; third: string[] };

export const songs: Songs = {
    first: ["Por Fe", "Suenen Dulces Himnos"],
    second: ["Al Mundo Paz", "Noche de Paz"],
    third: ["Cuando Grande es Dios"],
};

export const passageIds = {
    reading: "LUK.1.26-LUK.1.38",
    offering: "EPH.5.1-EPH.5.2",
    doxology: "1JN.5.10-1JN.5.12",
} as const;
