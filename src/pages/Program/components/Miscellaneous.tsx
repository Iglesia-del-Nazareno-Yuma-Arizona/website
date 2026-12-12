import * as S from "../styles";
import LiturgyItem from "./LiturgyItem";
import type { Dot } from "./LiturgyItem";

// Icons for announcements
import { icons, type IconName } from "../../../assets/icons/index";

export type Announcement = {
    id: number;
    icon: IconName;
    leadBold: string;
    leadText: string;
    details: string;
};

type MiscellaneousProps = {
    dot?: Dot; // For the timeline dot
    number?: string;
    category?: string;
    icon?: IconName;
    title?: string;
    subtext?: string;
    items?: Announcement[];
    buttonText: string;
};

const Miscellaneous = ({
    dot,
    number,
    category,
    icon,
    title,
    subtext,
    items,
    buttonText,
}: MiscellaneousProps) => (
    <LiturgyItem dot={dot} number={number} category={category}>
        <S.LiturgyTitle>{title}</S.LiturgyTitle>
        <S.DivRow>
            {icon && (
                <S.MetaIcon
                    className="meta-icon"
                    $src={icons[icon]}
                    aria-hidden="true"
                />
            )}
            <S.MiscellaneousSubheader>{subtext}</S.MiscellaneousSubheader>
        </S.DivRow>
        {items && (
            <S.AnnouncementsList>
                {items.map((item, i) => (
                    <S.AnnouncementsRow key={item.id} $hasDivider={i > 0}>
                        <S.AnnouncementIcon
                            src={icons[item.icon] ?? icons.celebration}
                            alt=""
                        />
                        <S.AnnouncementBody>
                            <S.AnnouncementLead>
                                <strong>{item.leadBold}</strong> {item.leadText}
                            </S.AnnouncementLead>
                            <S.AnnouncementDetails>
                                {item.details}
                            </S.AnnouncementDetails>
                        </S.AnnouncementBody>
                    </S.AnnouncementsRow>
                ))}
            </S.AnnouncementsList>
        )}

        <S.AnnouncementButton to="/announcements">
            <S.AnnouncementButtonContent>
                <S.AnnouncementButtonText>
                    {buttonText}
                </S.AnnouncementButtonText>
            </S.AnnouncementButtonContent>
        </S.AnnouncementButton>
    </LiturgyItem>
);

export default Miscellaneous;

/* And this can be used in the following way o
 *
 *
    <Miscellaneous
    dot="primary"
    number={next()}
     icon="movie"
     title="Video"
     subtext={t("video")}
     items={items}
    />
*/
