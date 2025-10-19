import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";

import SignIn from "./pages/SignIn";
import Inbox from "./pages/Inbox";
import Chat from "./pages/Chat";
import Profile from "./pages/Profile";
import Desktop from "./pages/Desktop";

const router = createBrowserRouter([
  { path: "/", element: <SignIn /> },
  { path: "/inbox", element: <Inbox /> },
  { path: "/chat/:id", element: <Chat /> },
  { path: "/profile", element: <Profile /> },
  { path: "/desktop", element: <Desktop /> }
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
