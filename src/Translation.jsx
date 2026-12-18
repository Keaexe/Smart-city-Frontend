import { Segmented } from "antd";
import { useTranslation } from "react-i18next";


export default function Translation() {
    const { i18n } = useTranslation();

    function changeLanguage(language) {
        i18n.changeLanguage(language);
        localStorage.setItem("language", language);
    }

    return (
        <Segmented
            options={[
                { label: "EN", value: "en" },
                { label: "FR", value: "fr" }
            ]}
            value={i18n.language}
            onChange={changeLanguage}
        />
    );
}
