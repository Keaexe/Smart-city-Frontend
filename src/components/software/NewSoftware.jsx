// AI MADE COMPONENT (claude opus 5.5)
import { useState } from "react";
import { checkType } from "../../utils/checkImageType";
import { API_PATH, IMAGE_ACCEPT } from "../../constants";
import { Form, Input, Button, notification, Checkbox, Upload, message } from "antd";
import { useNavigate } from "react-router";
import { fetchWithAuth } from "../../context/Auth";

const UploadButton = ({ name }) => {
  const [messageAPI, messageContextHolder] = message.useMessage();
  return (
    <>
      {messageContextHolder}
      <Form.Item name={name} getValueFromEvent={(e) => e.file}>
        <Upload beforeUpload={file => checkType(file, messageAPI.error)} maxCount={1} accept={IMAGE_ACCEPT}>
          <Button>Upload</Button>
        </Upload>
      </Form.Item>
    </>
  );
};

export default function NewSoftware() {
  const [saving, setSaving] = useState(false);
  const [notifAPI, antdContextHolder] = notification.useNotification();
  const navigate = useNavigate();

  async function onFinish(values) {
    const formData = new FormData();
    Object.entries(values)
      .filter(([, value]) => value !== undefined) // skip images that were not picked
      .forEach(([key, value]) => formData.append(key, value));

    setSaving(true);
    try {
      const res = await fetchWithAuth(API_PATH + "/software", {
        method: "POST",
        body: formData
      });
      if (!res.ok)
        throw Error(res.status + " " + res.statusText);
      navigate("..", { relative: "path" }); // back to the list, which refetches
    } catch (e) {
      notifAPI.error({
        title: "Could not create software",
        description: e instanceof TypeError // if the error comes from fetch
          ? "The connection with the server failed, check your internet"
          : e.message
      });
    } finally {
      setSaving(false);
    }
  }

  const required = [{ required: true, whitespace: true }];

  return (
    <>
      {antdContextHolder}
      <h1>New software</h1>
      <Form
        layout="vertical"
        initialValues={{ is_open: false }}
        onFinish={onFinish}
        autoComplete="off"
        style={{ maxWidth: 600 }}
      >
        <h4>Logo :</h4>
        <UploadButton name="logo"/>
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
        <UploadButton name="screenshot_1"/>
        <h4>Screenshot 2 :</h4>
        <UploadButton name="screenshot_2"/>
        <h4>Screenshot 3 :</h4>
        <UploadButton name="screenshot_3"/>
        <Form.Item>
          <Button type="primary" htmlType="submit" loading={saving}>Create</Button>
        </Form.Item>
      </Form>
    </>
  )
}
