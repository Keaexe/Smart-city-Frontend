import { useContext } from "react";
import Theme from "../context/Theme";

function TopBanner() {
  const { theme, setTheme } = useContext(Theme);

  function toggleTheme() {
    setTheme(theme === "light" ? "dark" : "light");
  }

  return (
    <header className="top-banner">
      <h1>Switch Open</h1>
      <button onClick={toggleTheme}>☀️/🌕</button>
    </header>
  )
}

export default TopBanner;
