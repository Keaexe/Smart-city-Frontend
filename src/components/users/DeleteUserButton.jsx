import { useState } from "react";
import { Alert, Button, Modal } from "antd";

import { axiosBasedAPI as api } from "../../api/client";

const DeleteUserButton = ({ userId, userName, onSuccess }) => {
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
      .delete(`/user/${userId}`)
      .then(() => {
        setOpen(false);
        onSuccess ? onSuccess() : null;
      })
      .catch((error) => {
        const messages = {
          401: "Your session has expired. Please sign in again.",
          403: "You do not have permission to delete this user.",
          404: "This user no longer exists.",
          409: "This account cannot be deleted.",
        };

        setServerError(
          !error.response
            ? "Unable to reach the server."
            : messages[error.response.status] ||
                "Unable to delete this user. Please try again.",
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
        title="Delete the user"
        open={open}
        onOk={handleOk}
        onCancel={handleCancel}
        confirmLoading={confirmLoading}
        okText="Delete"
        cancelText="Cancel"
        okButtonProps={{ danger: true }}
        cancelButtonProps={{ disabled: confirmLoading }}
        closable={!confirmLoading}
      >
        <p>Confirm #{userId} '{userName}' deletion? This action cannot be reverse.</p>

        {serverError && (
          <Alert type="error" showIcon description={serverError} />
        )}
      </Modal>
    </>
  );
};

export default DeleteUserButton;
