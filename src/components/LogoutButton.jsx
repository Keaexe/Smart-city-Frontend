import { useContext } from "react";
import { Button } from "antd";

import { AuthContext } from "../context/Auth";

export default function LogoutButton() {
  const { logout } = useContext(AuthContext);

  return (
    <Button color="purple" onClick={logout}>
      Se déconnecter
    </Button>
  );
}