export const API_PATH = "http://localhost:3000/API/V1";
export const IMAGE_ACCEPT = ".webp,.png,.jpg,.jpeg"; // file picker filter, the user can bypass it
export const ROLE_COLORS = {
  admin: "darkgreen",
  moderator: "darkblue",
  user: "inherit",
};
export const TABS = [
  {
    path: "/software",
    title: "Software",
    description: "Here is where all software live",
  },
  {
    path: "/category",
    title: "Categories",
    description: "Looking for a software but you don't know it's name ? Check out categories",
  },
  {
    path: "/user",
    title: "Users",
    description: "Manage users",
  },
  {
    path: "/review",
    title: "Reviews",
    description: "Create, see and edit reviews",
  },
  {
    path: "/history",
    title: "History",
    description: "See and edit history",
  },
  {
    path: "/alternative",
    title: "Alternatives",
    description: "Edit and create bonds between software",
  }
];
