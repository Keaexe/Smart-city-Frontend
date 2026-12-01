import Software from "./components/Software";

export const TABS = [
  {
    path: "/software",
    title: "Software",
    description: "Here is where all proprietary software live",
    component: <Software/>
  },
  {
    path: "/category",
    title: "Categories",
    description: "Looking for a software but you don't know it's name ? Check out categories",
    component: <h1>This is the category component</h1>
  },
  {
    path: "/user",
    title: "Users",
    description: "Manage users",
    component: <h1>This is the user component</h1>
  },
  {
    path: "/review",
    title: "Reviews",
    description: "Create, see and edit reviews",
    component: <h1>This is the review component</h1>
  },
  {
    path: "/history",
    title: "History",
    description: "See history",
    component: <h1>This is the history component</h1>
  },
  {
    path: "/alternative",
    title: "Alternatives",
    description: "Here is the FOSS software",
    component: <h1>This is the alternatives component</h1>
  }
]

export const API_PATH = "https://example.com";
