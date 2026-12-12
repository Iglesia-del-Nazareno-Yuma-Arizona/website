import { css } from "styled-components";
import { borderRadius, color } from "./theme";

export const divRow = css`
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: calc(1rem - (sibling-count() * 0.1rem));
`;

export const iconMask = css<{ $src: string }>`
    background-color: currentColor;
    mask: url("${({ $src }) => $src}") no-repeat center / contain;
    -webkit-mask: url("${({ $src }) => $src}") no-repeat center / contain;
`;

export const button1 = css`
    display: inline-flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.5rem 0.75rem;
    border-radius: ${borderRadius("full")};
    border: 2px solid rgb(70, 70, 74);
    background-color: ${color("surfaceContainerLow")};
    margin-bottom: 1.25rem;
    font-size: 1rem;
    color: ${color("onSurfaceVariant")};
    transition: all 1s ease;
    align-self: flex-start;

    @media (hover: hover) {
        &:hover {
            background-color: ${color("surfaceContainerLow")};

            span {
                transform: translateX(-2px);
            }
        }
    }
`;

export const button1Content = css`
    display: flex;
    align-items: center;
    gap: 0.5rem;
`;

export const buttonText = css`
    font-weight: 500;
    letter-spacing: 0.025rem;
    color: ${color("onSurface")};
`;
