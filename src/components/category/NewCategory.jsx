import { useState } from "react";
import { API_PATH } from "../../constants";
import { Form, Input, Button, notification } from "antd";
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import EditableImage from "../EditableImage";
import { fetchWithAuth } from "../../context/Auth";


export default function NewCategory() {
    const [saving, setSaving] = useState(false);
    const [notifAPI, antdContextHolder] = notification.useNotification();
    const navigate = useNavigate();
    const { t } = useTranslation();

    async function onFinish(values) {

        const formData = new FormData();
        formData.append("name", values.name);
        formData.append("icon", values.icon);

        setSaving(true);
        try {
            const res = await fetchWithAuth(API_PATH + "/category", {
                method: "POST",
                body: formData
            });
            if (!res.ok)
                throw Error((await res.text()) || res.status + " " + res.statusText);
            navigate("..", { relative: "path" });
        } catch (e) {
            notifAPI.error({
                title: t("category.createError"),
                description: e instanceof TypeError
                  ? t("common.connectionError")
                  : e.message
            });
        } finally {
            setSaving(false);
        }
    }

    const required = [{ required: true, whitespace: true }, { min: 2, max: 100 }];

    return (
      <>
          {antdContextHolder}
          <h1>{t("category.newTitle")}</h1>
          <Form
            layout="vertical"
            onFinish={onFinish}
            autoComplete="off"
            style={{ maxWidth: 600 }}
          >
              <h4>{t("category.icon")} :</h4>
              <Form.Item name="icon" rules={[{ required: true, message: t("category.iconRequired") }]}>
                  <EditableImage alt="Category icon" />
              </Form.Item>
              <Form.Item label={t("common.name")} name="name" rules={required}>
                  <Input />
              </Form.Item>
              <Form.Item>
                  <Button type="primary" htmlType="submit" loading={saving}>{t("common.create")}</Button>
              </Form.Item>
          </Form>
      </>
    );
}
