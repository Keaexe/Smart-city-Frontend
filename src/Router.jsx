import { createBrowserRouter } from "react-router";
import { TABS } from "./constants";
import Layout from "./components/Layout";
import Home from "./components/Home";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> }, // default child
      ...TABS.map(tab => ({
        path: tab.path,
        element: tab.component
      })),
      { path: "*", element: <Home /> },
    ],
  },
]);

export default router;
