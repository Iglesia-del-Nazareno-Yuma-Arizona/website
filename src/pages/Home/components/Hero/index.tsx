import { useEffect, useRef } from "react";
import * as S from "./styles";

type HeroSectionProps = {
    videoUrl?: string;
    poster?: string;
    videoUrlSmall?: string;
};

const HeroSection = ({
    videoUrl = "/video/heroExample-3better.mp4",
    videoUrlSmall = "video/hero-720p.mp4",
    poster = "../../../../assets/IDN-front-webp.webp",
}: HeroSectionProps) => {
    const videoRef = useRef<HTMLVideoElement>(null);

    // Phones get the smaller video file
    const src = window.matchMedia("(max-width: 768px)").matches
        ? videoUrlSmall
        : videoUrl;

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        // Visitors who prefer reduced motion see poster
        if (window.matchMedia("(prefers-reduced-motion: reduced)").matches) {
            video.pause();
            return;
        }

        // Play only when visible so no decode off screen
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                void video.play().catch(() => {});
            } else {
                video.pause();
            }
        });

        observer.observe(video);
        return () => observer.disconnect();
    }, []);

    return (
        <S.HeroContainer id="hero">
            <S.HeroBanner>
                <S.HeroVideo
                    ref={videoRef}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    poster={poster}
                >
                    <source src={src} type="video/mp4" />
                    Your browser does not support the video tag.
                </S.HeroVideo>

                <S.HeroScrim />

                <S.HeroContent>
                    <S.HeroTagLine>Bienvenido • Welcome</S.HeroTagLine>

                    <S.HeroTitleGroup>
                        <S.HeroPrimaryTitle>
                            Una familia de fe en Yuma
                        </S.HeroPrimaryTitle>
                        <S.HeroSecondaryTitle>
                            A family of faith in Yuma
                        </S.HeroSecondaryTitle>
                    </S.HeroTitleGroup>

                    <S.HeroDescription>
                        Una comunidad con un corazón grande para Dios y nuestro
                        prójimo. Te damos la bienvenida tal como eres.
                    </S.HeroDescription>
                </S.HeroContent>
            </S.HeroBanner>
        </S.HeroContainer>
    );
};

export default HeroSection;
