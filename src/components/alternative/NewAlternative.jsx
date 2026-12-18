import { useState } from "react";
import { API_PATH } from "../../constants";
import { Form, Button, notification } from "antd";
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import { fetchWithAuth } from "../../context/Auth";
import SoftwareSelect from "../SoftwareSelect";

export default function NewAlternative() {
    const [saving, setSaving] = useState(false);
    const [notifAPI, antdContextHolder] = notification.useNotification();
    const navigate = useNavigate();
    const { t } = useTranslation();

    async function onFinish(values) {
        setSaving(true);
        try {
            const res = await fetchWithAuth(API_PATH + "/alternative", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(values)
            });
            if (!res.ok) {

                throw Error((await res.text()) || res.status + " " + res.statusText);
            }
            navigate("..", { relative: "path" });
        } catch (e) {
            notifAPI.error({
                title: t("alternative.createError"),
                description: e instanceof TypeError //
                    ? t("common.connectionError")
                    : e.message
            });
        } finally {
            setSaving(false);
        }
    }

    return (
        <>
            {antdContextHolder}
            <h1>{t("alternative.newTitle")}</h1>
            <Form
                layout="vertical"
                onFinish={onFinish}
                autoComplete="off"
                style={{ maxWidth: 600 }}
            >
                <Form.Item label={t("alternative.proprietary")} name="closed_soft" rules={[{ required: true }]}>
                    <SoftwareSelect open={false} placeholder={t("alternative.chooseProprietary")} />
                </Form.Item>
                <Form.Item label={t("alternative.openSource")} name="alternative" rules={[{ required: true }]}>
                    <SoftwareSelect open={true} placeholder={t("alternative.chooseOpenSource")} />
                </Form.Item>
                <Form.Item>
                    <Button type="primary" htmlType="submit" loading={saving}>{t("common.create")}</Button>
                </Form.Item>
            </Form>
        </>
    )
}
