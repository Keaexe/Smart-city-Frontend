//AI-assisted code review and correction.

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Alert, Button, Descriptions, Flex, Form, Input, Rate, Spin } from "antd";
import { axiosBasedAPI as api } from "../../api/client";
import DeleteReviewButton from "./DeleteReviewButton";

function getErrorMessage(error, isEditing) {
  if (!error.response) {
    return "Unable to reach the server.";
  }

  const { status, data } = error.response;

  const messages = {
    401: "Your session has expired. Please sign in again.",
    403: "You do not have permission to perform this action.",
    404: isEditing
      ? "This review could not be found."
      : "This software could not be found.",
  };

  if (messages[status]) {
    return messages[status];
  }

  const errors = data?.errors;
  const hasValidationErrors = status === 422 && Array.isArray(errors);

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

// Un seul formulaire pour créer (/review/new) et modifier (/review/:id) un avis
export default function ReviewForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const isEditing = Boolean(id);

  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    form.resetFields();
    setReview(null);
    setServerError("");

    if (!id) {
      setLoading(false);
      return;
    }

    setLoading(true);

    api
      .get(`/review/${id}`)
      .then(({ data }) => {
        setReview(data);

        form.setFieldsValue({
          stars_count: data.stars_count,
          comment: data.comment ?? "",
        });

      })
      .catch((error) => {
        setServerError(getErrorMessage(error, true));
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id, form]);

  const onFinish = (values) => {
    setServerError("");
    setSaving(true);

    const request = isEditing
      ? api.patch(`/review/${id}`, {
          stars_count: values.stars_count,
          comment: values.comment || undefined,
        })
      : api.post("/review", {
          software: Number(values.software), 
          stars_count: values.stars_count,
          comment: values.comment || undefined,
        });

    return request
      .then(() => {
        navigate("/review");
      })
      .catch((error) => {
        setServerError(getErrorMessage(error, isEditing));
      })
      .finally(() => {
        setSaving(false);
      });
  };

  return (
    <Flex vertical gap="middle" style={{ maxWidth: 600 }}>
      <h1>{isEditing ? "Modify review" : "Add review"}</h1>

      <Button
        onClick={() => navigate("/review")}
        style={{ alignSelf: "flex-start" }}
      >
        Back to reviews
      </Button>

      {serverError && (
        <Alert
          type="error"
          showIcon
          description={
            <span style={{ whiteSpace: "pre-line" }}>{serverError}</span>
          }
        />
      )}

      {review && (
        <Descriptions
          column={1}
          size="small"
          items={[
            { key: "id", label: "ID", children: review.id },
            {
              key: "software",
              label: "Software",
              children: review.software_review_softwareTosoftware.name,
            },
            {
              key: "author",
              label: "Author",
              children: review.user_review_userTouser.name,
            },
            {
              key: "date",
              label: "Date",
              children: new Date(review.timestamp).toLocaleString("fr"),
            },
            {
              key: "reports",
              label: "Reports",
              children: review.report_count ?? 0,
            },
          ]}
        />
      )}

      <Spin spinning={loading}>
        <Form
          form={form}
          layout="vertical"
          initialValues={{ stars_count: 0 }}
          onFinish={onFinish}
          disabled={loading || saving || (isEditing && !review)}
        >
          {!isEditing && (
            <Form.Item
              label="Software ID"
              name="software"
              rules={[
                {
                  required: true,
                  message: "Software ID is required.",
                },
              ]}
            >
              <Input type="number" min={1} />
            </Form.Item>
          )}

          <Form.Item
            label="Stars"
            name="stars_count"
            rules={[
              {
                type: "number",
                min: 0.5,
                message: "Please choose between 0.5 and 5 stars.",
              },
            ]}
          >
            <Rate allowHalf allowClear={false} />
          </Form.Item>

          <Form.Item
            label="Comment"
            name="comment"
            rules={[{ whitespace: true, message: "Comment cannot be blank." }]}
          >
            <Input.TextArea autoSize={{ minRows: 4 }} maxLength={1000} />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={saving}>
              {isEditing ? "Save changes" : "Create review"}
            </Button>
          </Form.Item>
          {isEditing && review && (
            <DeleteReviewButton
              reviewId={review.id}
              softwareName={review.software_review_softwareTosoftware.name}
              onSuccess={() => navigate("/review", { replace: true })}
            />
          )}
        </Form>
      </Spin>
    </Flex>
  );
}
