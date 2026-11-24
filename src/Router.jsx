import { createBrowserRouter } from "react-router";
import { tabs } from "./constants";
import Layout from "./components/Layout";
import Home from "./components/Home";

const router = createBrowserRouter([
  {
    path: "/home",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> }, // default child
      ...tabs.map(tab => ({
        path: tab.path,
        element: <h1>Place here the {tab.title} component</h1>,
      })),
      { path: "*", element: <Home /> },
    ],
  },
]);

export default router;
