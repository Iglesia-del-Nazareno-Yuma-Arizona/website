import * as S from "../styles";
import type { Verse } from "../../../services/bibleapi";
export type { Verse };

type ScriptureBoxProps = {
    verses: Verse[];
};

export const ScriptureBox = ({ verses }: ScriptureBoxProps) => (
    <S.ScriptureBox>
        {Array.isArray(verses) &&
            verses.map(({ n, text }) => (
                <p key={n}>
                    <strong>{n}</strong> {text}
                </p>
            ))}
    </S.ScriptureBox>
);
