import styled, { css, keyframes } from "styled-components";
import { borderRadius, color } from "../../styles/theme";

export type Tone = "featured" | "neutral" | "warm";

const pulse = keyframes`
    50% {
        opacity: 0.5rem;
    }
`;

const focusRing = css`
    &:focus-visible {
        outline: 2px solid ${color("primary")};
        outline-offset: 2px;
    }
`;

/* Page header */

export const Page = styled.div`
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    width: 100%;
    max-width: 28rem;
    margin: 0 auto;
    padding: 1.5rem 1rem 6rem;
`;

export const Intro = styled.section`
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
`;

export const Badge = styled.div`
    align-self: flex-start;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.25rem 0.75rem;
    border-radius: ${borderRadius("full")};
    background: ${color("secondaryContainer")};
    color: ${color("onSecondaryContainer")};
    font-size: 14px;
    font-weight: 600;
    letterp-spacing: 0.05em;
    text-transform: uppercase;
`;

export const Titles = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
`;

export const Heading = styled.h1`
    margin: 0;
    color: ${color("onSurface")};
    font-size: 1.5rem;
    font-weight: 700;
    line-height: 1.25;
    letter-spacing: -0.025em;
`;

export const Subtitle = styled.p`
    margin: 0;
    display: flex;
    align-items: center;
    gap: 0.375rem;
    color: ${color("onSurfaceVariant")};
    font-size: 0.75rem;
`;

/* Draws a downloaded SVG using only its shape (CSS mask). It takes the
 * parent's text color unless a tone is given. */

const iconColor = {
    secondary: color("secondary"),
    muted: color("outline"),
} as const;

export const Icon = styled.span<{
    $src: string;
    $size: number;
    $tone?: keyof typeof iconColor;
}>`
    display: inline-block;
    flex-shrink: 0;
    width: ${({ $size }) => $size}px;
    height: ${({ $size }) => $size}px;
    background-color: ${({ $tone }) =>
        $tone ? iconColor[$tone] : "currentColor"};
    -webkit-mask: url("${({ $src }) => $src}") center / contain no-repeat;
    mask: url("${({ $src }) => $src}") center / contain no-repeat;
`;

export const Card = styled.article<{ $featured?: boolean }>`
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 0.875rem;
    padding: 1.25rem;
    border-radius: ${borderRadius("single")};
    background: ${color("surfaceContainerLowest")};
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);

    ${({ $featured }) =>
        $featured &&
        css`
            overflow: hidden;

            /* soft glow in the top right corner */
            &::before {
                content: "";
                position: absolute;
                top: 0;
                right: 0;
                width: 7rem;
                height: 7rem;
                border-radius: ${borderRadius("full")};
                background: rgba(251, 220, 154, 0.2);
                filter: blur(40px);
                pointer-events: none;
            }
        `}
`;

export const CardTop = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
`;

export const tagTone = {
    featured: css`
        background: ${color("secondaryContainer")};
        color: ${color("onSecondaryContainer")};
    `,

    neutral: css`
        background: ${color("surfaceContainerHigh")};
        color: ${color("onSurfaceVariant")};
    `,

    warm: css`
        background: rgba(251, 220, 154, 0.7);
        color: ${color("onSecondaryContainer")};
    `,
};

export const Tag = styled.span<{ $tone: Tone }>`
    display: inline-flex;
    align-items: center;
    gap: 0.375rem;
    padding: 0.125rem 0.625rem;
    border-radius: ${borderRadius("full")};
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;

    ${({ $tone }) => tagTone[$tone]}
`;

export const LiveDot = styled.span`
    width: 0.375rem;
    height: 0.375rem;
    border-radius: ${borderRadius("full")};
    background: ${color("secondary")};
    animation: ${pulse} 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;

    @media (prefers-reduced-motion: reduce) {
        animation: none;
    }
`;

export const CornerIcon = styled.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 2rem;
    height: 2rem;
    border-radius: ${borderRadius("full")};
    color: ${color("secondary")};
`;

export const DatePill = styled.span`
    padding: 0.125rem 0.625rem;
    border-radius: ${borderRadius("full")};
    background: ${color("onPrimary")};
    font-size: 13.5px;
    font-weight: 600;
    white-space: nowrap;
`;

export const TitleGroup = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
`;

export const Title = styled.h2`
    margin: 0;
    color: ${color("onSurface")};
    font-size: 1rem;
    font-weight: 600;
    line-height: 1.4;
    letter-spacing: -0.025em;
`;

export const Meta = styled.p`
    margin: 0;
    display: flex;
    align-items: center;
    gap: 0.25rem;
    color: ${color("secondary")};
    font-size: 0.75rem;
    font-weight: 500;
`;

export const Media = styled.div`
    overflow: hidden;
    border-radius: 0.75rem;
`;

export const Photo = styled.img<{ $tall?: boolean }>`
    display: block;
    width: 100%;
    height: ${({ $tall }) => ($tall ? "9rem" : "8rem")};
    object-fit: cover;
`;

export const Body = styled.p`
    margin: 0;
    padding: 0.875rem;
    border-radius: 0.75rem;
    background: rgba(247, 243, 242, 0.7);
    color: ${color("onSurface")};
    font-size: 0.875rem;
    line-height: 1.625;
`;

export const Chips = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 0.375rem;
    padding-top: 0.125rem;
`;

export const Chip = styled.span`
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    padding: 0.25rem 0.75rem;
    border-radius: ${borderRadius("full")};
    background: ${color("onSurfaceVariant")};
    font-size: 14px;
    font-weight: 500;
`;

export const Footer = styled.div`
    display: flex;
    align-items: center;
    justity-content: space-between;
    gap: 0.75rem;
    padding-top: 0.25rem;
`;

export const TextAction = styled.p`
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    padding: 0.25rem 0;
    color: ${color("primary")};
    font-size: 0.75rem;
    font-weigth: 600;
    transition: opacity 0.2s ease;

    @media (hover: hover) and (pointer: fine) {
        &:hover {
            opacity: 0.75;
        }
    }

    ${focusRing}

    @media (prefers-reduced-motion: reduce) {
        transition: none;
    }
`;

export const Cta = styled.p`
    margin-top: 0.25rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    padding: 0.625rem 1rem;
    border-radius: 0.75rem;
    background: ${color("onSurface")};
    font-size: 0.75rem;
    font-weight: 600;
    transition: background-color 0.2s ease;

    @media (hover: hover) and (pointer: fine) {
        &:hover {
            background: ${color("surfaceContainerHigh")};
        }
    }

    ${focusRing}

    @media (prefers-reduced-motion: reduce) {
        transition: none;
    }
`;

export const CtaLabel = styled.span`
    display: flex;
    align-items: center;
    gap: 0.5rem;
`;
