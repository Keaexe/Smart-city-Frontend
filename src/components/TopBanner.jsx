import { useContext } from "react";

import Theme from "../context/Theme";
import LogoutButton from "./LogoutButton";
import Translation from "../Translation.jsx";

function TopBanner() {
  const { theme, setTheme } = useContext(Theme);

  function toggleTheme() {
    setTheme(theme === "light" ? "dark" : "light");
  }

  return (
    <header className="top-banner">
      <h1>Switch Open</h1>
      <button onClick={toggleTheme}>☀️/🌕</button>
       <Translation />
      <LogoutButton/>
    </header>
  )
}

export default TopBanner;
