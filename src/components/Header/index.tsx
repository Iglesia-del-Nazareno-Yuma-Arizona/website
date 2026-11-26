import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import * as S from "./styles";

const HEADER_HEIGHT = 64; // 4 rem, in px

interface HeaderProps {
    title?: string;
    subtitle?: string;
    href?: string;
    hasHero?: boolean;
}

export default function Header({
    title = "Yuma",
    subtitle = "Iglesia Del Nazareno",
    href = "/",
    hasHero,
}: HeaderProps) {
    const { pathname } = useLocation();

    /* Detects home page automatically, unless hasHero  is passed explicitly */

    const effectiveHasHero = hasHero ?? pathname === "/";
    const [heroOutOfView, setHeroOutOfView] = useState(false);

    useEffect(() => {
        if (!effectiveHasHero) return;

        const hero = document.getElementById("hero");

        /* No Hero on the page (e.g., the placeholder home): stay solid */
        if (!hero) {
            setHeroOutOfView(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => setHeroOutOfView(!entry.isIntersecting),
            /* The hero counts as "passed" once its bottom edge goes under the header bar */
            { rootMargin: `-${HEADER_HEIGHT}px 0px 0px 0px` },
        );

        observer.observe(hero);
        return () => observer.disconnect();
    }, [effectiveHasHero, pathname]);

    const isSolid = !effectiveHasHero || heroOutOfView;

    return (
        <S.Header $isSolid={isSolid} $hasHero={effectiveHasHero}>
            <S.HeaderInner>
                <S.HeaderBrandGroup>
                    <S.BrandLink to={href}>
                        <S.Logo
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 115 114"
                            fill="none"
                        >
                            <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M62.2 6.045c-10.591 15.71-4.375 27.01-3.468 28.483 4.225 6.816 14.442 10.517 28.118 21.109 1.356 1.044 13.227 12.437 12.704 24.446-.028 1.147-.14 1.958.047 1.902 2.991-.895 12.46-15.496 4.431-28.82-5.207-8.642-23.678-20.781-23.763-20.828-1.636-.95 4.983.392 10.227 2.928 9.151 4.41 43.308 25.061 8.628 55.922-5.6 4.979-14.62 15.552-16.312 17.137-.262.279-.365.065-.42-.019-1.823-3.04-.842-15.561-21.435-15.58-10.573-.018-25.67.588-38.812-4.53C-1.787 78.88-.496 59.813 1.308 52.084 3.281 41.52 12.385 38.135 12.245 38.816c-.897 4.317-5.524 18.545.3 29.136C24.303 91.96 53.75 82.936 70.836 88.782 83.25 93.024 82.549 99.904 83.69 102.03c.467.886 4.421-4.857 6.88-9.659 3.187-6.181 2.72-16.428-1.487-24.017-1.953-3.534-7.842-9.697-23.575-19.16C33.13 29.736 60.087 4.796 62.2 6.045"
                                fill="#010102"
                            />
                            <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M18.11 23.545c-.15-5.081 4.73-13.91 4.73-10.992s-6.366 22.852 28.314 45.312c.383.224.524.7.215.7-14.012.055-21.36-5.334-26.389-9.128-5.496-4.578-7.44-9.361-8.067-11.291-.374-1.026.206-.7.327-.541 2.683 3.888 10.274 12.344 16.181 13.762.178.037-15.648-11.925-15.302-27.831zm50.643 19.822c-9.226-5.837-12.395-5.678-11.077-17.836 1.047-7.067 4.132-11.216 5.45-12.754.682-.858.776-.224.626 0-10.507 23.066 5.32 31.103 4.992 30.6zm15.108 47.065c1.01 1.464-.056 3.599-2.309.97-.785-.924-1.43-2.061-.794-2.294s2.402.289 3.113 1.324z"
                                fill="#010102"
                            />
                            <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M66.345 42.043c6.02 2.536 9.217-5.92 5.403-10.675-.663-.942.57-.56 1.075-.317 2 .96 5.815 3.16 8.068 8.344 1.533 3.534-.515 8.895-3.637 9.986-2.907-1.417-9.067-4.177-10.918-7.347z"
                                fill="#010102"
                            />
                        </S.Logo>
                        <S.BrandText>
                            <S.TitleText>{title}</S.TitleText>
                            <S.SubtitleText $isSolid={isSolid}>
                                {subtitle}
                            </S.SubtitleText>
                        </S.BrandText>
                    </S.BrandLink>
                </S.HeaderBrandGroup>
            </S.HeaderInner>
        </S.Header>
    );
}
