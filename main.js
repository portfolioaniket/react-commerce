import ReactDom from "react-dom/client";
import App from "./App";
import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./pages/HomePage";
import Contact from "./pages/ContactPage";
import Error from "./components/Error";
import Details from "./components/Details";
import Cart from "./pages/CartPage";
import Checkout from "./pages/CheckoutPage";
import { lazy, Suspense } from "react";

const rootElement = document.getElementById("root");
const root = ReactDom.createRoot(rootElement);

const About = lazy(() => import("./pages/AboutPage"));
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
