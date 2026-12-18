import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Alert, Avatar, Image, Button, Descriptions, Flex, Form, Input, Spin } from "antd";

import { axiosBasedAPI as api } from "../../api/client";
import PromoteUserButton from "./PromoteUserButton";
import DeleteUserButton from "./DeleteUserButton";
import { BackButton } from "../BackButton";

import { ROLE_COLORS } from "../../constants";

function getErrorMessage(error) {
  if (!error.response) {
    return "Unable to reach the server.";
  }

  const { status, data } = error.response;

  const messages = {
    401: "Your session has expired. Please sign in again.",
    403: "You do not have permission to perform this action.",
    404: "This user could not be found.",
  };

  if (messages[status]) {
    return messages[status];
  }

  const errors = data?.errors;
  const hasValidationErrors = status === 422;

  if (hasValidationErrors) {
    return errors.map((item) => item.message).join("\n");
  }

  const serverMessage = data?.message;
  const isTextMessage = typeof serverMessage === "string";

  if (isTextMessage) {
    return serverMessage;
  }

  return "Something went wrong. Please try again.";
}

export default function UserForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const isEditing = Boolean(id);

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    form.resetFields();
    setUser(null);
    setServerError("");

    if (!id) {
      setLoading(false);
      return;
    }

    setLoading(true);

    api
      .get(`/user/${id}`, { signal })
      .then(({ data }) => {
        if (signal.aborted) return;

        setUser(data);

        form.setFieldsValue({
          name: data.name,
          profile_picture_path: data.profile_picture_path ?? "",
        });
      })
      .catch((error) => {
        if (signal.aborted) return;

        setServerError(getErrorMessage(error));
      })
      .finally(() => {
        if (!signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [id, form]);

  const onFinish = (values) => {
    setServerError("");
    setSaving(true);

    const request = isEditing
      ? api.patch(`/user/${id}`, {
          name: values.name,
          profile_picture_path: values.profile_picture_path || undefined,
        })
      : api.post("/user", {
          name: values.name,
          password: values.password,
        });

    return request
      .then(() => {
        navigate("/user");
      })
      .catch((error) => {
        setServerError(getErrorMessage(error));
      })
      .finally(() => {
        setSaving(false);
      });
  };

  return (
    <Flex vertical gap="middle" style={{ maxWidth: 600 }}>
      <h1>{isEditing ? "Modify user" : "Add user"}</h1>

      <BackButton style={{ alignSelf: "flex-start" }}/>

      {serverError && (
        <Alert
          type="error"
          showIcon
          description={
            <span style={{ whiteSpace: "pre-line" }}>{serverError}</span>
          }
        />
      )}

      {user && (
        <Descriptions
          column={1}
          size="small"
          items={[
            { key: "id", label: "ID", children: user.id },
            {
              key: "role",
              label: "Role",
              children: (
                <span style={{ color: ROLE_COLORS[user.role] }}>
                  {user.role}
                </span>
              ),
            },
            { key: "score", label: "Score", children: user.score },
          ]}
        />
      )}

      <Spin spinning={loading}>
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          disabled={loading || saving || (isEditing && !user)}
        >
          <Form.Item
            label="Name"
            name="name"
            rules={[
              {
                required: true,
                whitespace: true,
                message: "Name is required.",
              },
            ]}
          >
            <Input />
          </Form.Item>

          {!isEditing && (
            <Form.Item
              label="Password"
              name="password"
              rules={[
                {
                  required: true,
                  message: "Password is required.",
                },
              ]}
            >
              <Input.Password autoComplete="new-password" />
            </Form.Item>
          )}
          {isEditing && user && (<Image preview={{actionsRender: () => null}} height={100} maxWidth={100} src={user.profile_picture_path} />)}
          {isEditing && (
            <Form.Item
              label="Profile picture URL"
              name="profile_picture_path"
              rules={[
                {
                  type: "url",
                  message: "Invalid URL.",
                },
              ]}
            >
              <Input placeholder="https://example.com/avatar.png" />
            </Form.Item>
          )}

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={saving}>
              {isEditing ? "Save changes" : "Create user"}
            </Button>
          </Form.Item>
          {isEditing && user && (
            <Flex gap="1rem">
              <PromoteUserButton
                user={user}
                onSuccess={(role) => {
                  setUser((current) => ({ ...current, role }));
                }}
              />
              <PromoteUserButton
                demote
                user={user}
                onSuccess={(role) => {
                  setUser((current) => ({ ...current, role }));
                }}
              />
              <DeleteUserButton
                userId={user.id}
                userName={user.name}
                onSuccess={() => navigate("/user", { replace: true })}
              />
            </Flex>
          )}
        </Form>
      </Spin>
    </Flex>
  );
}
