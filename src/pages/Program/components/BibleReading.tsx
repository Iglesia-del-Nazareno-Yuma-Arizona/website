import * as S from "../styles";
import LiturgyItem from "./LiturgyItem";
import { ScriptureBox, type Verse } from "./ScriptureBox";

type BibleReadingProps = {
    number: string;
    title: string;
    reference: string;
    verses: Verse[];
};

const BibleReading = ({
    number,
    title,
    reference,
    verses,
}: BibleReadingProps) => (
    <LiturgyItem number={number} category="Palabra / Scripture">
        <S.CardTitleRow>
            <S.LiturgyTitle>{title}</S.LiturgyTitle>
            <S.ScriptureReference>{reference}</S.ScriptureReference>
        </S.CardTitleRow>

        <ScriptureBox verses={verses} />
    </LiturgyItem>
);

export default BibleReading;
