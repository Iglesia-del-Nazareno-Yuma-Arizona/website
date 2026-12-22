import styled, { css, keyframes } from "styled-components";
import { borderRadius, color } from "../../styles/theme";

const shimer = keyframes`
    0% {
        background-position: -200% 0;
    }
    100% {
        background-position: 200$ 0;
    }
`;

export const SekeletonContainer = styled.div`
    padding: 0.875rem;
    background-color: ${color("surfaceContainerLow")};
    border-radius: 0.75rem;
    border: 1px solid ${({ theme }) => theme.colors.outlineVariant}33;
    display: flex;
    flex-direction: column;
    gap: 0.625rem;
`;

export const HeaderGroup = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.375rem;
`;

export const LinesGroup = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.625rem;
    padding-top: 0.25rem;
`;

export const cellBase = css`
    height: 14px;
    border-radius: ${borderRadius("full")};
    background: linear-gradient(
        90deg,
        ${color("surfaceContainerHigh")} 25%,
        #e0dbd9 50%,
        ${color("surfaceContainerHigh")} 75%
    );
    background-size: 200% 100%;
    background-attachment: fixed;
    animation: ${shimer} 1.6s ease-in-out infinite;
`;

export const TitleLine = styled.div`
    ${cellBase}
    height: 16px;
    width: 38%;
    margin-bottom: 4px;
`;

export const SubtitleLine = styled.div`
    ${cellBase}
    height: 12px;
    width: 56%;
    margin-bottom: 10px;
    opacity: 0.75;
`;

export const VerseLine = styled.div<{ $short?: boolean }>`
    ${cellBase}
    width: ${({ $short }) => ($short ? "72%" : "100%")};
`;
