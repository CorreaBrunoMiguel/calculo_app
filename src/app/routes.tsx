import { createBrowserRouter } from "react-router-dom";
import Layout from "../ui/Layout";
import Home from "../pages/Home";
import VolumeHome from "../pages/VolumeHome";
import ChapterHome from "../pages/ChapterHome";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/:volumeId", element: <VolumeHome /> },
      { path: "/:volumeId/capitulo/:chapterId", element: <ChapterHome /> }
    ]
  }
]);
