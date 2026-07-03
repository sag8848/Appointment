import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";

const router = createBrowserRouter([
    {
        path: "",
        element: <Home />,
    },

    {
        path: "About",
        element: <h1>This is my About Page</h1>,
    },


]);

export default router;
