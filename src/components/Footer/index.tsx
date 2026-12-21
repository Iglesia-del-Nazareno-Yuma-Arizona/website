import * as S from "./styles";

const Footer = () => {
    return (
        <S.Footer>
            <S.Address>
                <S.FooterTitle>Iglesia Del Nazareno</S.FooterTitle>
                <S.FooterSubtitle>
                    210 W 9th St • Yuma, AZ 85364
                </S.FooterSubtitle>
            </S.Address>

            <S.Divider />

            <S.Copyright>
                NBLA © 2005 The Lockman Foundation. All rights reserved.
            </S.Copyright>

            <S.Copyright>
                NASB © 1960, 1971, 1977, 1995 The Lockman Foundation. All
                rights reserved.
            </S.Copyright>
        </S.Footer>
    );
};

export default Footer;
