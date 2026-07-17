import ReactDom from "react-dom/client";
import App from "./App";
import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./components/Home";
import Contact from "./components/Contact";
import Error from "./components/Error";
import Details from "./components/Details";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import { lazy, Suspense } from "react";

const rootElement = document.getElementById("root");
const root = ReactDom.createRoot(rootElement);

const About = lazy(() => import("./components/About"));
const routeConfig = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <Error />,
    children: [
      { path: "/", element: <Home /> },
      {
        path: "/about",
        element: (
          <Suspense fallback={<h3>Loading</h3>}>
            <About />
          </Suspense>
        ),
      },
      { path: "/checkout", element: <Checkout /> },
      { path: "/contact", element: <Contact /> },
      { path: "/product/:id", element: <Details /> },
      { path: "/cart", element: <Cart /> },
    ],
  },
]);
root.render(<RouterProvider router={routeConfig} />);
