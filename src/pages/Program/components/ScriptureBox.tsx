import * as S from "../styles";

export type Verse = { n: number; text: string };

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
