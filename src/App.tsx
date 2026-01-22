import { createBrowserRouter, RouterProvider, type RouteObject } from "react-router-dom"
import Layout from "./layout/Layout"
import ProductListPage from "./pages/ProductListPage"
import ProductByIDPage from "./pages/ProductByIDPage"
import CartPage from "./pages/CartPage"
import AboutPage from "./pages/AboutPage"
import HomePage from "./pages/HomePage"

const routes : RouteObject[]= [
  {
    path: "",
    element: <Layout />,
    children:[
      {
        index:true,
        element: <HomePage />
      },
      {
        path: "about",
        element: <AboutPage />
      },
      {
        path:"shop",
        children: [
          {
            index: true,
            element: <ProductListPage />
          },
          {
            path:"products",
            element: <ProductListPage />
          },
          {
            path:"products/:productID",
            element: <ProductByIDPage />
          },
          {
            path: "products/:productID/customisation",
            element: <ProductByIDPage />
          },
          {
            path: "cart",
            element: <CartPage />
          }
        ]
      }
    ]
  }
]

const router = createBrowserRouter(routes)
function App() {

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
