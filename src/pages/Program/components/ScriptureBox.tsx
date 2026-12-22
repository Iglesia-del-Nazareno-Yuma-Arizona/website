import LoadingSkeleton from "../../../components/LoadingSkeleton";
import * as S from "../styles";
import type { Verse } from "../../../services/bibleApi";

export type { Verse };

type ScriptureBoxProps = {
    verses: Verse[];
    isLoading?: boolean;
    skeletonRows?: number;
};

export const ScriptureBox = ({
    verses,
    isLoading = false,
    skeletonRows = 8,
}: ScriptureBoxProps) => {
    if (isLoading && verses.length === 0) {
        return <LoadingSkeleton rows={skeletonRows} />;
    }

    return (
        <S.ScriptureBox>
            {Array.isArray(verses) &&
                verses.map(({ n, text }) => (
                    <p key={n}>
                        <strong>{n}</strong> {text}
                    </p>
                ))}
        </S.ScriptureBox>
    );
};
