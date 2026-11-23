import { useContext } from "react";
import whiteLogo from "../assets/SwitchOpen.png";
import blackLogo from "../assets/SwitchOpenBlack.png";
import Theme from "../context/Theme";

function LeftBanner() {
  return (
    <>
      <img src={useContext(Theme) === "light" ? blackLogo : whiteLogo} alt="SwitchOpen logo"/>
    </>
  );
}

export default LeftBanner;
