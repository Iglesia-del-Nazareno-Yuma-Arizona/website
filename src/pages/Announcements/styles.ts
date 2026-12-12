import styled from "styled-components";
import { color } from "../../styles/theme";

export const PageArticle = styled.article`
    flex: 1;
    width: 100%;
    max-width: 56rem;
    margin: 0 auto;
    padding: 2rem 1.5rem 6rem;
    display: flex;
    flex-direction: column;
    gap: 2rem;

    @media (width >= 768px) {
        padding: 4rem 2rem;
        gap: 3rem;
    }
`;

export const TitleSection = styled.section`
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
`;

export const Eyebrow = styled.p`
    margin: 0;
    font-size: 0.75rem;
    line-height: 1.5;
    font-weight: 500;
    color: ${color("secondary")};
    text-transform: uppercase;
    letter-spacing: 0.05em;
`;

export const PageHeading = styled.h1`
    margin: 0;
    font-size: 2rem;
    line-height: 1.25;
    font-weight: 700;
    color: ${color("onSurface")};
    letter-spacing: -0.025em;
    text-wrap: balance;

    @media (width >= 768px) {
        font-size: 3rem;
        line-height: 1.2;
    }
`;

export const AnnouncementsListSection = styled.section`
    border-top: 1px solid ${color("borderGrayish")};
    border-bottom: 1px solid ${color("borderGrayish")};

    & > article + article {
        border-top: 1px solid ${color("borderGrayish")};
    }
`;

export const CardArticle = styled.article`
    padding: 1.5rem 0;
    display: grid;
    grid-template-columns: 1fr;
    gap: 0.75rem;
    align-items: baseline;

    @media (width >= 768px) {
        padding: 2rem 0;
        grid-template-columns: repeat(12, minmax(0, 1fr));
        gap: 2rem;
    }
`;

export const MetaColumn = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;

    @media (width >= 768px) {
        grid-column: span 4 / span 4;
        flex-direction: column;
        align-items: flex-start;
        justify-content: flex-start;
        gap: 0.25rem;
    }
`;

export const CategoryTag = styled.span<{ $isFeatured?: boolean }>`
    font-size: 14px;
    line-height: 1.5;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: ${({ $isFeatured }) =>
        $isFeatured ? color("secondary") : color("onSurfaceVariant")};
`;

export const DateTimeText = styled.span`
    font-size: 12.5px;
    line-height: 1.5;
    font-weight: 500;
    color: ${color("onSurfaceVariant")};
    font-variant-numeric: tabular-nums;

    @media (width >= 768px) {
        font-size: 14px;
        font-weight: 400;
    }
`;

export const ContentColumn = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.625rem;

    @media (width >= 768px) {
        grid-column: span 8 / span 8;
    }
`;

export const CardTitle = styled.h2`
    margin: 0;
    font-size: 1.25rem;
    line-height: 1.3;
    font-weight: 600;
    color: ${color("onSurface")};
    text-wrap: balance;

    @media (width >= 768px) {
        font-size: 1.5rem;
    }
`;

export const DateTime = styled.span`
    font-size: 15px;
    font-weight: 500;
    color: ${color("announcementsDateTimeText")};
`;
export const CardDescription = styled.p`
    margin: 0;
    font-size: 1rem;
    line-height: 1.5;
    font-weight: 400;
    color: ${color("onSurfaceVariant")};
    max-width: 65ch;
    text-wrap: pretty;

    @media (width >= 768px) {
        font-size: 1rem;
    }
`;
