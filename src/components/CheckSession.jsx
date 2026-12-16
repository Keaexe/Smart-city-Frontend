import { useEffect, useState } from "react";
import { Button, Result, Space, Spin } from "antd";
import { axiosBasedAPI } from "../api/client";
import LogoutButton from "./LogoutButton";

const CheckSession = ({ children, setToken }) => {
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let active = true;

    axiosBasedAPI
      .get("/user/me")
      .then(() => {
        if (active) setStatus("success");
      })
      .catch(error => {
        if (!active) return;

        if (error.response?.status === 401) {
          localStorage.removeItem("access_token");
          setToken("");
        } else {
          setStatus("error");
        }
      });

    return () => {
      active = false;
    };
  }, [setToken]);

  if (status === "loading") {
    return <Spin fullscreen />;
  }

  if (status === "error") {
    return (
      <Result
        status="error"
        title="Impossible de vérifier la session"
        subTitle="Réessaie ou reconnecte-toi."
        extra={
          <Space>
            <Button onClick={() => window.location.reload()}>
              Réessayer
            </Button>
            <LogoutButton />
          </Space>
        }
      />
    );
  }

  return children;
}

export default CheckSession