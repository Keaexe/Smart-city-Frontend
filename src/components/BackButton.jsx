import { useNavigate } from "react-router";
import { Button } from "antd";

export function BackButton({style,text="Back",}) {
  const navigate = useNavigate();

  return (
    <Button style={style} onClick={() => navigate(-1)}>
      {text}
    </Button>
  );
}
