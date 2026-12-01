import { useContext } from "react";
import whiteLogo from "../assets/SwitchOpen.png";
import blackLogo from "../assets/SwitchOpenBlack.png";
import Theme from "../context/Theme";
import { TABS } from "../constants";
import Tab from "./Tab";
import { Link } from "react-router";

function LeftBanner() {
  return (
    <nav className="left-banner">
      <Link to={"/"}>
        <img src={useContext(Theme).theme === "light" ? blackLogo : whiteLogo} alt="SwitchOpen logo"/>
      </Link>
      {
        TABS.map(tab =>
          <Tab key={tab.path} content={tab}></Tab>
        )
      }
    </nav>
  );
}
export default LeftBanner;
