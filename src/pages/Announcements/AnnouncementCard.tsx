import * as S from "./styles";
import type { AnnouncementItem } from "./translation";

interface AnnouncementCardProps {
    items: AnnouncementItem[];
}

export default function AnnouncementCard({ items }: AnnouncementCardProps) {
    return (
        <>
            {items.map((item) => (
                <S.CardArticle key={item.id}>
                    <S.MetaColumn>
                        <S.CategoryTag $isFeatured={item.isFeatured}>
                            {item.tag}
                        </S.CategoryTag>
                        <S.DateTime>{item.dateTime}</S.DateTime>
                    </S.MetaColumn>

                    <S.ContentColumn>
                        <S.CardTitle>{item.title}</S.CardTitle>
                        <S.CardDescription>
                            {item.description}
                        </S.CardDescription>
                    </S.ContentColumn>
                </S.CardArticle>
            ))}
        </>
    );
}
