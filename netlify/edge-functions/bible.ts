type ApiNode = {
    type?: string;
    name?: string;
    text?: string;
    attrs?: { number?: string; [key: string]: unknown };
    items?: ApiNode[];
};

function extractVerses(content: ApiNode[]): { n: number; text: string }[] {
    const verses: { n: number; text: string }[] = [];
    let current: { n: number; text: string } | null = null;

    const walk = (nodes: ApiNode[]) => {
        for (const node of nodes) {
            // New verse marker
            if (node.type === "tag" && node.name === "verse") {
                const n = Number.parseInt(node.attrs?.number ?? "", 10);
                if (!Number.isNaN(n)) {
                    current = { n, text: "" };
                    verses.push(current);
                    continue; // Skip children so the printed verse number isn't duplicated
                }
            }

            // Skip chapter labels if any slip through
            if (
                node.type === "tag" &&
                node.name === "char" &&
                node.attrs?.style === "c"
            ) {
                continue;
            }

            if (
                node.type === "text" &&
                typeof node.text === "string" &&
                current
            ) {
                current.text += node.text;
                continue;
            }

            if (Array.isArray(node.items)) {
                walk(node.items);
                // Add a space at paragraph boundaries so words don't join
                if (
                    node.name === "para" &&
                    current &&
                    current.text &&
                    !current.text.endsWith(" ")
                ) {
                    current.text += " ";
                }
            }
        }
    };

    walk(content);

    return verses.map(({ n, text }) => ({
        n,
        text: text.replace(/\s+/g, " ").trim(),
    }));
}

export default async (request: Request) => {
    const url = new URL(request.url);
    const passage = url.searchParams.get("passage")?.trim();
    const lang = url.searchParams.get("lang");

    if (!passage || (lang !== "es" && lang !== "en")) {
        return Response.json(
            {
                error: "Pasage inválido o nulo/lang / Missing or invalid passage/lang",
            },
            { status: 400 },
        );
    }

    const apiKey = Netlify.env.get("API_BIBLE_KEY");
    const bibleId = Netlify.env.get(
        lang === "es" ? "BIBLE_ID_ES" : "BIBLE_ID_EN",
    );

    if (!apiKey || !bibleId) {
        return Response.json(
            { error: "Missing Bible API configuration" },
            { status: 500 },
        );
    }

    const params = new URLSearchParams({
        "content-type": "json",
        "include-titles": "false",
        "include-notes": "false",
        "include-chapter-numbers": "false",
        "include-verse-numbers": "true",
    });

    const apiRes = await fetch(
        `https://rest.api.bible/v1/bibles/${bibleId}/passages/${encodeURIComponent(passage)}?${params}`,
        { headers: { "api-key": apiKey } },
    );

    if (!apiRes.ok) {
        return Response.json(
            { error: "Failed to fetch passage / Error al solicitar pasaje" },
            { status: apiRes.status },
        );
    }

    const payload = await apiRes.json();
    const content = Array.isArray(payload?.data?.content)
        ? payload.data.content
        : [];
    const verses = extractVerses(content);

    return Response.json({ verses });
};
