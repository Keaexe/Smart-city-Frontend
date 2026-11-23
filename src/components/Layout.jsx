import { Outlet } from "react-router";
import TopBanner from "./TopBanner";
import LeftBanner from "./LeftBanner";

function Layout() {
  return (
    <>
      <TopBanner />
      <LeftBanner />
      <Outlet />
    </>
  );
}

export default Layout;
