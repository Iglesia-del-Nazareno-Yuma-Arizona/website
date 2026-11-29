import styled, { css } from "styled-components";
import { Link } from "react-router-dom";
import { borderRadius, color } from "../../styles/theme";

type OptionProps = { $open: boolean; $index: number };

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

const focusRing = css`
    &:focus-visible {
        outline: 2px solid #1c1c1e;
        outline-offset: 3px;
        box-shadow: 0 0 0 6px rgba(253, 248, 248, 0.9);
    }
`;

export const Wrapper = styled.aside`
    position: fixed;
    right: 1.25rem;
    bottom: 5.5rem;
    z-index: 100;
`;

export const Trigger = styled.button<{ $open: boolean }>`
    position: relative;
    z-index: 10;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    height: 52px;
    padding: 0 1.25rem 0 1rem;
    border: 1.5px solid ${color("triggerOutline")};
    border-radius: ${borderRadius("full")};
    background-color: ${({ $open }) =>
        $open ? color("triggerOutline") : color("textPrimary")};
    color: ${color("surface")};
    font-family: inherit;
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 0.025em;
    text-transform: uppercase;
    cursor: pointer;
    user-select: none;
    scale: ${({ $open }) => ($open ? 0.98 : 1)};
    box-shadow: ${({ $open }) =>
        $open
            ? "0 4px 12px -2px rgba(28, 28, 30, 0.25)"
            : "0 8px 24px -4px rgba(28, 28, 30, 0.35), 0 2px 6px -1px rgba(28, 28, 30, 0.2)"};
    transition:
        background-color 0.3s ${EASE},
        box-shadow 0.3s ${EASE},
        scale 0.3s ${EASE};

    @media (hover: hover) and (pointer: fine) {
        &:hover {
            background-color: ${color("triggerHover")};
            scale: 0.98;
        }
    }

    ${focusRing}

    @media (prefers-reduced-motion: reduce) {
        transition: none;
    }
`;

export const ToggleIcon = styled.span<{ $open: boolean }>`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    border-radius: ${borderRadius("full")};
    background: ${({ $open }) =>
        $open ? "rgba(255, 255, 255, 0.2)" : "rgba(255, 255, 255, 0.12)"};
    transform: ${({ $open }) => ($open ? "rotate(45deg)" : "none")};
    transition:
        transform 0.35s ${EASE},
        background 0.35s ${EASE};

    @media (prefers-reduced-motion: reduce) {
        transition: none;
    }
`;

const optionStyles = css<OptionProps>`
    --y: ${({ $index }) => -(64 + $index * 60)}px;
    --delay: ${({ $open, $index }) => ($open ? 0.08 * ($index + 1) : 0)}s;

    position: absolute;
    right: 0;
    bottom: 0;
    z-index: 5;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    height: 48px;
    padding: 0 1.2rem 0 0.9rem;
    border: 1.5px solid ${color("textPrimary")};
    border-radius: ${borderRadius("full")};
    background-color: ${color("optionsBg")};
    color: ${color("textPrimary")};
    white-space: nowrap;
    cursor: pointer;
    box-shadow: 0 4px 14px -2px rgba(28, 28, 30, 0.18);

    opacity: ${({ $open }) => ($open ? 1 : 0)};
    visibility: ${({ $open }) => ($open ? "visible" : "hidden")};
    pointer-events: ${({ $open }) => ($open ? "auto" : "none")};
    transform: ${({ $open }) =>
        $open ? "translateY(var(--y))" : "translateY(0)"};
    transition:
        opacity 0.35s ${EASE} var(--delay),
        transform 0.35s ${EASE} var(--delay),
        visibility 0.35s ${EASE} var(--delay),
        scale 0.15s ease,
        background-color 0.2s ease;

    @media (hover: hover) and (pointer: fine) {
        &:hover {
            background-color: ${color("optionHover")};
            scale: 0.98;
        }
    }

    &:active {
        background-color: ${color("optionHover")};
    }

    ${focusRing}

    @media (prefers-reduced-motion: reduce) {
        transition: none;
    }
`;

export const OptionLink = styled(Link)<OptionProps>`
    ${optionStyles}
`;

export const OptionButton = styled.button<OptionProps>`
    ${optionStyles}
`;

export const Icon = styled.span<{ $src: string; $size?: number }>`
    display: inline-block;
    flex-shrink: 0;
    width: ${({ $size = 18 }) => $size}px;
    height: ${({ $size = 18 }) => $size}px;
    background-color: currentColor;
    -webkit-mask: url("${({ $src }) => $src}") center / contain no-repeat;
    mask: url("${({ $src }) => $src}") center / contain no-repeat;
`;
