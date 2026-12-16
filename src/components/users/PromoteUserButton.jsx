import { useState } from "react";
import { Button, message } from "antd";
import { axiosBasedAPI as api } from "../../api/client";

const promotedRoleByRole = {
  user: "moderator",
  moderator: "admin",
};

const demotedRoleByRole = {
  admin: "moderator",
  moderator: "user",
};

export default function PromoteUserButton({ user, onSuccess, demote = false }) {
  const [loading, setLoading] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();

  const nextRole = demote
    ? demotedRoleByRole[user.role]
    : promotedRoleByRole[user.role];

  const changeRole = () => {
    if (!nextRole || loading) return;

    setLoading(true);

    api
      .patch(`/user/${user.id}/role`, {
        role: nextRole,
      })
      .then(() => {
        onSuccess(nextRole);
        messageApi.success(`${user.name} is now ${nextRole}.`);
      })
      .catch((error) => {
        const messages = {
          401: "Your session has expired. Please sign in again.",
          403: "You do not have permission to change this user's role.",
          404: "This user no longer exists.",
        };

        messageApi.error(
          !error.response
            ? "Unable to reach the server."
            : messages[error.response.status] ||
                "Unable to change this user's role. Please try again.",
        );
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <>
      {contextHolder}

      <Button
        onClick={changeRole}
        loading={loading}
        disabled={!nextRole}
        variant="solid"
        color={demote ? "orange" : "green"}
      >
        {demote ? "Demote" : "Promote"}
      </Button>
    </>
  );
}
