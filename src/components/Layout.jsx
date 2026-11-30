import { useContext } from "react";
import { Outlet } from "react-router";
import TopBanner from "./TopBanner";
import LeftBanner from "./LeftBanner";
import Theme from "../context/Theme";

function Layout() {
  return (
    <div className="layout" data-theme={useContext(Theme).theme}>
      <TopBanner />
      <LeftBanner />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
