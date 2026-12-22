import * as S from "./styles";

type LoadingSkeletonProps = {
    rows?: number;
    showHeader?: boolean;
    ariaLabel?: string;
};

const LoadingSkeleton = ({
    rows = 8,
    showHeader = true,
    ariaLabel = "Cargando Lectura Bíblica",
}: LoadingSkeletonProps) => {
    return (
        <S.SekeletonContainer
            role="status"
            aria-live="polite"
            aria-label={ariaLabel}
        >
            {showHeader && (
                <S.HeaderGroup>
                    <S.TitleLine />
                    <S.SubtitleLine />
                </S.HeaderGroup>
            )}

            <S.LinesGroup>
                {Array.from({ length: rows }).map((_, index) => (
                    <S.VerseLine key={index} $short={index % 2 === 1} />
                ))}
            </S.LinesGroup>
        </S.SekeletonContainer>
    );
};

export default LoadingSkeleton;
