import { create } from "zustand";

import {
    fetchPassageFromApi,
    type BibleLang,
    type Verse,
} from "../services/bibleApi";

interface BibleState {
    // Keyed by `${lang}:${passageId}` so ES/EN toggles use cached results
    passages: Record<string, Verse[]>;
    loadingKeys: Record<string, boolean>;
    errors: Record<string, string | null>;
    fetchPassage: (passageid: string, lang: BibleLang) => Promise<void>;
}

export const useBibleStore = create<BibleState>()((set, get) => ({
    passages: {},
    loadingKeys: {},
    errors: {},

    fetchPassage: async (passageId, lang) => {
        const cacheKey = `${lang}:${passageId}`;
        const { passages, loadingKeys } = get();

        // Skip network request if already cached or currently in flight
        if (passages[cacheKey] || loadingKeys[cacheKey]) return;

        set((state) => ({
            loadingKeys: { ...state.loadingKeys, [cacheKey]: true },
            errors: { ...state.errors, [cacheKey]: null },
        }));

        try {
            const verses = await fetchPassageFromApi(passageId, lang);

            set((state) => ({
                passages: { ...state.passages, [cacheKey]: verses },
                loadingKeys: { ...state.loadingKeys, [cacheKey]: false },
            }));
        } catch (err) {
            const message =
                err instanceof Error ? err.message : "Error al cargar el texto";

            set((state) => ({
                loadingKeys: { ...state.loadingKeys, [cacheKey]: false },
                errors: { ...state.errors, [cacheKey]: message },
            }));
        }
    },
}));
