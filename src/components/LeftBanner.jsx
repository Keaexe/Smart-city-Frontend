import { useContext } from "react";
import whiteLogo from "../assets/SwitchOpen.png";
import blackLogo from "../assets/SwitchOpenBlack.png";
import Theme from "../context/Theme";
import { tabs } from "../constants";
import Tab from "./Tab";

function LeftBanner() {
  return (
    <nav className="left-banner">
      <img src={useContext(Theme).theme === "light" ? blackLogo : whiteLogo} alt="SwitchOpen logo"/>
      {tabs.map(
          tab => <Tab key={tab.title} content={tab}/>
      )}
    </nav>
  );
}

export default LeftBanner;
