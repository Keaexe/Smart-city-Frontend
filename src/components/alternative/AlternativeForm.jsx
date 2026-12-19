import { useEffect, useState } from "react";
import { API_PATH } from "../../constants";
import { Spin, Form, Button, notification } from "antd";
import { useParams } from "react-router";
import { useTranslation } from "react-i18next";
import { fetchWithAuth } from "../../context/Auth";
import SoftwareSelect from "../SoftwareSelect";
// traduction ajouter
// Affihce un formulaire qui permet de consulter et modifier le lien entre un logiciel proprietaire et son alternative open source
export default function AlternativeForm() {
    const [alternative, setAlternative] = useState(null);
    const [error, setError] = useState(null);
    const [saving, setSaving] = useState(false);
    const [notifAPI, antdContextHolder] = notification.useNotification();
    const { id } = useParams();
    const { t } = useTranslation();
    useEffect(() => { fetchAlternative() }, [id]);

// recupere depuis l'api les infos de l'alternative
    async function fetchAlternative() {
        try {
            const res = await fetchWithAuth(API_PATH + "/alternative/" + id);
            if (!res.ok)
                throw Error(res.status + " " + res.statusText);
            setAlternative(await res.json()); // met a jour les infos de l alternative
            setError(null); // enregistre les erreurs
        } catch (e) {
            setError(e);
        }
    }
// verifie les modifs du formulaire et les enregistre dans l'api
    async function onFinish(values) {

        const closedChanged = values.closed_soft !== alternative.closed_soft;
        const openChanged = values.alternative !== alternative.alternative;
        if (!closedChanged && !openChanged) {
            notifAPI.info({ title: t("common.nothingToSave") });
            return;
        }

        const changes = {};
        if (closedChanged) {
            changes.closed_soft = values.closed_soft;
        }
        if (openChanged) {
            changes.alternative = values.alternative;
        }

        setSaving(true);// indique si sauvegarde est en cours
        try {
            const res = await fetchWithAuth(API_PATH + "/alternative/" + id, { // effectue une requete vers api en utilisant authentification
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(changes)
            });
            if (!res.ok) {
                throw Error((await res.text()) || res.status + " " + res.statusText);
            }
            notifAPI.success({ title: t("alternative.saved") });
            fetchAlternative(); // refresh the names
        } catch (e) {
            notifAPI.error({
                title: t("alternative.saveError"),
                description: e instanceof TypeError // if the error comes from fetch
                    ? t("common.connectionError")
                    : e.message
            });
        } finally {
            setSaving(false);
        }
    }

    if (error) {
        return <p style={{ color: "red" }}> {t("alternative.fetchOneError")}<br />{error.message} </p>
    }
    if (!alternative) {
        return <Spin />;
    }

    return (
        <>
            {antdContextHolder}
            <h1>
                {alternative.software_alternative_closed_softTosoftware.name}
                {" → "}
                {alternative.software_alternative_alternativeTosoftware.name}
            </h1>
            <p>{t("common.id")}: {alternative.id}</p>
            <Form
                layout="vertical"
                initialValues={alternative}
                onFinish={onFinish}
                autoComplete="off"
                style={{ maxWidth: 600 }}
            >
                <Form.Item label={t("alternative.proprietary")} name="closed_soft" rules={[{ required: true }]}>
                    <SoftwareSelect open={false} />
                </Form.Item>
                <Form.Item label={t("alternative.openSource")} name="alternative" rules={[{ required: true }]}>
                    <SoftwareSelect open={true} />
                </Form.Item>
                <Form.Item>
                    <Button type="primary" htmlType="submit" loading={saving}>{t("common.save")}</Button>
                    <Button htmlType="reset" style={{ marginLeft: 8 }}>{t("common.reset")}</Button>
                </Form.Item>
            </Form>
        </>
    )
}
