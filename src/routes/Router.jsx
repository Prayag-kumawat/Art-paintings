import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Layout from "../layout/Layout";

import Home from "../pages/home/Home";
import Contact from "../pages/home/Contact";
import About from "../pages/home/About";
import Gallery from "../pages/home/Gallery";
import Error from "../pages/error/Error";

/* Auth Pages */
import Signup from "../pages/auth/Signup";
import Signin from "../pages/auth/Signin";
import VerifyEmail from "../pages/auth/VerifyEmail";
import ForgetPassword from "../pages/auth/ForgetPassword";
import ResetPassword from "../pages/auth/ResetPassword";

import ProtectedRoute from "../components/ProtectedRoute";
import AdminLayout from "../layout/AdminLayout";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminPaintings from "../pages/admin/AdminPaintings";
import AdminOrders from "../pages/admin/AdminOrders";

import Profile from "../pages/Profile";
import Cart from "../pages/home/Cart";
import AddPainting from "../pages/admin/AddPainting";
import AdminEditPainting from "../pages/admin/AdminEditPainting";
import PaintingDetails from "../pages/home/PaintingDetails";

const Router = () => {
  const routes = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      errorElement: <Error />,
      children: [
        { index: true, element: <Home /> },
        {
          path: "gallery",
          element: (
            <ProtectedRoute>
              <Gallery />
            </ProtectedRoute>
          ),
        },
        {
          path: "paintings/:slug",
          element: <PaintingDetails />,
        },
        { path: "contact", element: <Contact /> },
        { path: "cart", element: <Cart /> },
        { path: "about", element: <About /> },
        { path: "profile", element: <Profile /> },
      ],
    },

    {
      path: "/admin",
      element: (
        <ProtectedRoute adminOnly>
          <AdminLayout />
        </ProtectedRoute>
      ),
      children: [
        { index: true, element: <AdminDashboard /> },
        { path: "dashboard", element: <AdminDashboard /> },
        { path: "paintings", element: <AdminPaintings /> },
        { path: "paintings/add", element: <AddPainting /> },
        { path: "orders", element: <AdminOrders /> },
        { path: "paintings/edit/:id", element: <AdminEditPainting /> },
      ],
    },

    // AUTH ROUTES
    { path: "/auth/signup", element: <Signup /> },
    { path: "/auth/signin", element: <Signin /> },
    { path: "/auth/verify-email", element: <VerifyEmail /> },
    { path: "/auth/forgot-password", element: <ForgetPassword /> },
    { path: "/auth/reset-password/:token", element: <ResetPassword /> },
  ]);

  return <RouterProvider router={routes} />;
};

export default Router;
