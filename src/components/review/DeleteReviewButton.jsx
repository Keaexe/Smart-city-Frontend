import { useState } from "react";
import { Alert, Button, Modal } from "antd";
import { axiosBasedAPI as api } from "../../api/client";

const DeleteReviewButton = ({ reviewId, softwareName, onSuccess }) => {

  const [open, setOpen] = useState(false);
  const [confirmLoading, setConfirmLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const showModal = () => {
    setServerError("");
    setOpen(true);
  };

  const handleOk = () => {
    if (confirmLoading) return;

    setConfirmLoading(true);
    setServerError("");

    return api
      .delete(`/review/${reviewId}`)
      .then(() => {
        setOpen(false);
        onSuccess ? onSuccess() : null;
      })
      .catch((error) => {
        const messages = {
          401: "Your session has expired. Please sign in again.",
          403: "You do not have permission to delete this review.",
          404: "This review is no longer available.",
        };

        setServerError(
          !error.response
            ? "Could not connect to the server."
            : messages[error.response.status] ||
                "Unable to delete this review. Please try again.",
        );
      })
      .finally(() => {
        setConfirmLoading(false);
      });
  };

  const handleCancel = () => {
    if (!confirmLoading) {
      setOpen(false);
    }
  };

  return (
    <>
      <Button variant="solid" color="danger" onClick={showModal}>
        Delete
      </Button>

      <Modal
        title="Delete the review"
        open={open}
        onOk={handleOk}
        onCancel={handleCancel}
        confirmLoading={confirmLoading}
        okText="Delete review"
        cancelText="Cancel"
        okButtonProps={{ danger: true }}
        cancelButtonProps={{ disabled: confirmLoading }}
        closable={!confirmLoading}
      >
        <p>Confirm #{reviewId} (on '{softwareName}') deletion? Are you sure you want to delete this review.</p>

        {serverError && (
          <Alert type="error" showIcon description={serverError} />
        )}
      </Modal>
    </>
  );
};

export default DeleteReviewButton;
