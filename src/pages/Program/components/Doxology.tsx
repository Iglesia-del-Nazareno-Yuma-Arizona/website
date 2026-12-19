import LiturgyItem, { type Dot } from "./LiturgyItem";
import * as S from "../styles";
import { ScriptureBox, type Verse } from "./ScriptureBox";

type DoxologyProps = {
    dot?: Dot;
    badgeVariant?: Dot;
    number: string;
    badge: string;
    title: string;
    subtitle: string;
    textTitle?: string;
    text?: Verse[];
};

const Doxology = ({
    dot,
    badgeVariant,
    number,
    badge,
    title,
    subtitle,
    textTitle,
    text,
}: DoxologyProps) => (
    <LiturgyItem
        dot={dot}
        number={number}
        badgeVariant={badgeVariant}
        badge={badge}
    >
        <S.DoxologyHeadingContainer>
            <S.LiturgyTitle>{title}</S.LiturgyTitle>

            <S.PastorSubText>{subtitle}</S.PastorSubText>
        </S.DoxologyHeadingContainer>

        {textTitle && text && text.length > 0 && (
            <S.DoxologyBox>
                <S.DoxologyTitle>{textTitle}</S.DoxologyTitle>
                <ScriptureBox verses={text} />
            </S.DoxologyBox>
        )}
    </LiturgyItem>
);

export default Doxology;
