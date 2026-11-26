import styled from "styled-components";
import { Link } from "react-router-dom";
import { color } from "../../styles/theme";

export const Header = styled.header<{
    $isSolid: boolean;
    $hasHero: boolean;
}>`
    --header-bg: ${({ $isSolid }) => ($isSolid ? "#ffffff" : "transparent")};
    --header-fg: ${({ $isSolid }) => ($isSolid ? color("primary") : "#ffffff")};
    --header-border: ${({ $isSolid }) =>
        $isSolid ? color("borderOutline") : "transparent"};
    position: ${({ $hasHero }) => ($hasHero ? "fixed" : "sticky")};
    top: 0;
    inset-inline: 0;
    z-index: 50;
    height: 4rem;
    color: var(--header-fg);
    background-color: var(--header-bg);
    border-bottom: 1px solid var(--header-border);

    transition:
        background-color 0.25s ease,
        color 0.25s ease,
        border-color 0.25s ease;

    /* gradient scrim  that crossfades with opacity */
    &::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: -1;
        /*background: linear-gradient(
            to bottom,
            rgba(0, 0, 0, 0.5) 0%,
            rgba(0, 0, 0, 0.2) 50%,
            transparent 100%
        );*/

        opacity: ${({ $isSolid, $hasHero }) => ($hasHero && !$isSolid ? 1 : 0)};
        transition: opacity 0.25s ease;
        pointer-events: none;
    }

    @media (prefers-reduced-motion: reduce) {
        transition: none;

        &::before {
            transition: none;
        }
    }
`;

export const HeaderInner = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    height: 100%;
    padding: 0 1.125rem;
    max-width: 64rem;
    /* margin: 0 auto; */
`;

export const HeaderBrandGroup = styled.div`
    display: flex;
    align-items: center;
`;

export const BrandLink = styled(Link)`
    display: flex;
    align-items: center;
    gap: 0.625rem;
    color: inherit;
    transition: opacity 0.2s ease;

    @media (hover: hover) {
        &:hover span.brand-icon-wrapper {
            border-color: ${color("primary")};
        }
    }
`;

// Church of the Nazarene Logo

export const Logo = styled.svg`
    width: 2rem;
    flex-shrink: 0;

    path {
        fill: currentColor;
        transition: fill 0.25s ease;
    }
`;

export const BrandText = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    line-height: 1;
`;

export const TitleText = styled.span`
    font-size: 22px;
    letter-spacing: 0.2rem;
    text-transform: uppercase;
    font-weight: 700;
    color: inherit;
`;

export const SubtitleText = styled.span<{ $isSolid: boolean }>`
    font-size: 14px;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: ${({ $isSolid }) =>
        $isSolid ? color("outline") : "rgba(255, 255, 255, 0.8)"};
    margin-top: 1px;
    transition: color 0.25s ease;
`;

export const HeaderActions = styled.div`
    display: flex;
    align-items: center;
    gap: 1rem;
`;
