import { createBrowserRouter } from "react-router-dom";
import Login from "../features/Auth/pages/login";
import Register from "../features/Auth/pages/Register";
import Dashboard from "../features/Chat/pages/Dashboard";
import Protected from "../features/Auth/components/Protected";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <Protected>
      <Dashboard />
    </Protected>
  },
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/register",
    element: <Register />
  },

])