import { useContext } from "react";
import Theme from "../context/Theme";

function TopBanner() {
  const { theme, setTheme } = useContext(Theme);

  function toggleTheme() {
    setTheme(theme === "light" ? "dark" : "light");
  }

  return (
    <>
      <h1>Switch Open</h1>
      <button onClick={toggleTheme}>☀️/🌕</button>
    </>
  )
}

export default TopBanner;
