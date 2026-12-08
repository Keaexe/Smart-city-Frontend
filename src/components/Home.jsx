import { useContext } from "react";
import Theme from "../context/Theme";
import whiteLogo from "../assets/SwitchOpen.png";
import blackLogo from "../assets/SwitchOpenBlack.png";

function Home() {
  return (
    <>
      <h1>Welcome to SwitchOpen</h1>
      <img src={useContext(Theme).theme === "light" ? blackLogo : whiteLogo} alt="SwitchOpen logo" height={200} />
    </>
  );
}

export default Home;
