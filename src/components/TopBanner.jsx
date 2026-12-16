import { useContext } from "react";

import Theme from "../context/Theme";
import LogoutButton from "./LogoutButton";

function TopBanner() {
  const { theme, setTheme } = useContext(Theme);

  function toggleTheme() {
    setTheme(theme === "light" ? "dark" : "light");
  }

  return (
    <header className="top-banner">
      <h1>Switch Open</h1>
      <button onClick={toggleTheme}>☀️/🌕</button>
      <LogoutButton/>
    </header>
  )
}

export default TopBanner;
