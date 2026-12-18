import { createBrowserRouter } from "react-router";

import Layout from "./components/Layout";
import Home from "./components/Home";
import Software from "./components/software/Software"
import SoftwareDetails from "./components/software/SoftwareDetails";
import NewSoftware from "./components/software/NewSoftware";
import Users from "./components/Users";
import History from "./components/History";
import Review from "./components/review/Review";

import { TABS } from "./constants";
import UserForm from "./components/users/UserForm";
import ReviewForm from "./components/review/ReviewForm";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> }, // default child
      {
        path: TABS[0].path,
        children: [
          {index:true, element: <Software/>},
          { path: "new", element: <NewSoftware /> },
          { path: ":id", element: <SoftwareDetails /> }
        ]
      },
      {
        path: TABS[1].path,
        element: <h1>This is the category component</h1>
      },
      {
        path: TABS[2].path,
        children: [
          {index: true, element: <Users />},
          { path: "new", element: <UserForm key="create" /> },
          {path:":id", element:<UserForm />},
        ]

      },
      {
        path: TABS[3].path,
        children: [
          { index: true, element: <Review /> },
          { path: "new", element: <ReviewForm key="create" /> },
          { path: ":id", element: <ReviewForm /> },
        ]
        
      },
      {
        path: TABS[4].path,
        element: <History />
      },
      {
        path: TABS[5].path,
        element: <h1>This is the alternatives component</h1>
      },
    ],
  },
  {path: "*", element: <Home/>}
]);

export default router;
