import { useEffect, useState } from "react";
import { API_PATH } from "../../constants";
import { Spin, Form, Input, Button, notification } from "antd";
import { useParams } from "react-router";
import { useTranslation } from "react-i18next";
import EditableImage from "../EditableImage"; // consulte et modifie image categorie
import { fetchWithAuth } from "../../context/Auth";
// traduction ajouter
// affiche un form qui permet de consulter et modifier une categorie
export default function CategoryForm() {
    const [category, setCategory] = useState(null);
    const [error, setError] = useState(null);
    const [saving, setSaving] = useState(false);

    const [notifAPI, antdContextHolder] = notification.useNotification();
    const { id } = useParams();
    const { t } = useTranslation();
    useEffect(() => { fetchCategory() }, [id]);

    async function fetchCategory() {// recupere les infos d'une categorie depuis api
        try {
            const res = await fetchWithAuth(API_PATH + "/category/" + id);
            if (!res.ok)
                throw Error(res.status + " " + res.statusText);
            setCategory(await res.json());
            setError(null);
        } catch (e) {
            setError(e);
        }
    }
// verifie les modif du form et les envoie à l'api pour les enregistrer
    async function onFinish(values) {

        const nameChanged = values.name !== category.name;
        const iconChanged = values.icon !== category.icon;
        if (!nameChanged && !iconChanged) {
            notifAPI.info({ title: t("common.nothingToSave") });
            return;
        }

        const formData = new FormData();
        if (nameChanged) {
            formData.append("name", values.name);
        }
        if (iconChanged) {
            formData.append("icon", values.icon);
        }

        setSaving(true);
        try {
            const res = await fetchWithAuth(API_PATH + "/category/" + id, {
                method: "PATCH",
                body: formData
            });
            if (!res.ok)
                throw Error((await res.text()) || res.status + " " + res.statusText);
            notifAPI.success({ title: t("category.saved") });
            fetchCategory();
        } catch (e) {
            notifAPI.error({
                title: t("category.saveError"),
                description: e instanceof TypeError
                    ? t("common.connectionError")
                    : e.message
            });
        } finally {
            setSaving(false);
        }
    }

    if (error) {
        return <p style={{ color: "red" }}> {t("category.fetchOneError")}<br />{error.message} </p>
    }
    if (!category) {
        return <Spin />;
    }

    const required = [{ required: true, whitespace: true }, { min: 2, max: 100 }];

    return (
        <>
            {antdContextHolder}
            <h1>{category.name}</h1>
            <p>{t("common.id")}: {category.id}</p>
            <Form
                layout="vertical"
                initialValues={category}
                onFinish={onFinish}
                autoComplete="off"
                style={{ maxWidth: 600 }}
            >
                <h4>{t("category.icon")} :</h4>
                <Form.Item name="icon">
                    <EditableImage src={category.icon} alt="Category icon" />
                </Form.Item>
                <Form.Item label={t("common.name")} name="name" rules={required}>
                    <Input />
                </Form.Item>
                <Form.Item>
                    <Button type="primary" htmlType="submit" loading={saving}>{t("common.save")}</Button>
                    <Button htmlType="reset" style={{ marginLeft: 8 }}>{t("common.reset")}</Button>
                </Form.Item>
            </Form>
        </>
    )
}
