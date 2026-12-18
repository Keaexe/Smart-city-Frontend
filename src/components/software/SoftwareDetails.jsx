import { useEffect, useState } from "react";
import { API_PATH } from "../../constants";
import { Spin, Form, Input, Button, notification, Checkbox } from "antd";
import { useParams } from "react-router";
import EditableImage from "../EditableImage";
import { fetchWithAuth } from "../../context/Auth";
import { BackButton } from "../BackButton";

export default function SoftwareDetails() {
  const [software, setSoftware] = useState(null);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [notifAPI, antdContextHolder] = notification.useNotification();
  const { id } = useParams();
  useEffect(() => { fetchSoftware() }, [id]);

  async function fetchSoftware() {
    try {
      const res = await fetchWithAuth(API_PATH + "/software/" + id);
      if (!res.ok)
        throw Error(res.status + " " + res.statusText);
      setSoftware(await res.json());
      setError(null);
    } catch (e) {
      setError(e);
    }
  }

  async function onFinish(values) {
    // only send the fields that have been modified
    const changes = Object.fromEntries(
      Object.entries(values).filter(([key, value]) => value !== software[key])
    );
    if (Object.keys(changes).length === 0) {
      notifAPI.info({ title: "Nothing to save" });
      return;
    }

    const formData = new FormData();
    Object.entries(changes).forEach(([key, value]) => formData.append(key, value));

    setSaving(true);
    try {
      const res = await fetchWithAuth(API_PATH + "/software/draft/" + software.current_draft, {
        method: "PATCH",
        body: formData
      });
      if (!res.ok)
        throw Error(res.status + " " + res.statusText);
      notifAPI.success({ title: "Software saved" });
      fetchSoftware(); // refresh last_modified and last_modified_by
    } catch (e) {
      notifAPI.error({
        title: "Could not save software",
        description: e instanceof TypeError // if the error comes from fetch
          ? "The connection with the server failed, check your internet"
          : e.message
      });
    } finally {
      setSaving(false);
    }
  }

  if (error) {
    return <p style={{ color: "red" }}> Could not fetch software:<br />{error.message} </p>
  }
  if (!software) {
    return <Spin />;
  }

  const required = [{ required: true, whitespace: true }];

  return (
    <>
      {antdContextHolder}
      <BackButton />
      <h1>{software.name}</h1>
      <p>
        Id: {software.id}
        <br />
        Last modified: {new Date(software.last_modified).toLocaleString("fr")} by {software.last_modified_by}
      </p>
      <Form
        layout="vertical"
        initialValues={software}
        onFinish={onFinish}
        autoComplete="off"
        style={{ maxWidth: 600 }}
      >
        <h4>Logo :</h4>
        <Form.Item name="logo">
          <EditableImage src={software.logo} alt="Software Logo" />
        </Form.Item>
        <Form.Item label="Name" name="name" rules={required}>
          <Input />
        </Form.Item>
        <Form.Item label="Short description" name="short_description" rules={required}>
          <Input />
        </Form.Item>
        <Form.Item label="Long description" name="long_description" rules={required}>
          <Input.TextArea autoSize={{ minRows: 4 }} />
        </Form.Item>
        <Form.Item label={null} name="is_open" valuePropName="checked">
          <Checkbox>Open Source</Checkbox>
        </Form.Item>
        <h4>Screenshot 1 :</h4>
        <Form.Item name="screenshot_1">
          <EditableImage src={software.screenshot_1} alt="Screenshot 1" />
        </Form.Item>

        <h4>Screenshot 2 :</h4>
        <Form.Item name="screenshot_2">
          <EditableImage src={software.screenshot_2} alt="Screenshot 2" />
        </Form.Item>

        <h4>Screenshot 3 :</h4>
        <Form.Item name="screenshot_3">
          <EditableImage src={software.screenshot_3} alt="Screenshot 3" />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" loading={saving}>Save</Button>
          <Button htmlType="reset" style={{ marginLeft: 8 }}>Reset</Button>
        </Form.Item>
      </Form>
    </>
  )
}
