export interface Verse {
    n: number;
    text: string;
}

export type BibleLang = "es" | "en";

export async function fetchPassageFromApi(
    passageId: string,
    lang: BibleLang,
): Promise<Verse[]> {
    // Points to the netlify edge function proxy (keeps bible key secret)
    const params = new URLSearchParams({ passage: passageId, lang });
    const response = await fetch(`/api/bible?${params.toString()}`);

    if (!response.ok) {
        throw new Error(`Error en cargar pasage(${response.status})`);
    }

    const data: { verses: Verse[] } = await response.json();

    return data.verses;
}
