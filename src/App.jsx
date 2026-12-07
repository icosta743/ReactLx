import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import FrontOffice from "./components/layouts/FrontOffice";
import ErrorPage from "./pages/ErrorPage";
import Homepage from "./pages/Homepage";
import ContentPage from "./pages/ContentPage";
import CoursesList from "./pages/CoursesList";
import CourseDetail from "./pages/CourseDetail";
import PrendasNatal from "./pages/PrendasNatal";
import PrendaDetail from "./pages/PrendaDetail";

const routes = createBrowserRouter([
  {
    path: "/",
    errorElement: <ErrorPage />,
    element: <FrontOffice />,
    children: [
      { path: "/", element: <Homepage /> },
      { path: "/content", element: <ContentPage /> },
      { path: "/courses", element: <CoursesList /> },
      { path: "/course-detail/:name", element: <CourseDetail /> },
      { path: "/prendas-natal", element: <PrendasNatal /> },
      { path: "/prenda-detail/:name", element: <PrendaDetail /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={routes} />;
}

export default App;