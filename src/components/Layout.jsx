import { Outlet } from "react-router";
import TopBanner from "./TopBanner";
import LeftBanner from "./LeftBanner";

function Layout() {
  return (
    <div className="layout">
      <TopBanner />
      <LeftBanner />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
