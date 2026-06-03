import {

  BrowserRouter,

  Routes,

  Route

} from "react-router-dom";

/*
|--------------------------------------------------------------------------
| LAYOUT
|--------------------------------------------------------------------------
*/

import MainLayout
from "../layouts/MainLayout";

/*
|--------------------------------------------------------------------------
| PUBLIC PAGES
|--------------------------------------------------------------------------
*/

import Home
from "../pages/public/Home";

import Courses
from "../pages/Courses";

import Book
from "../pages/Book";

import Instructor
from "../pages/Instructor";

import About
from "../pages/About";

import Category
from "../pages/Category";

import GoogleSuccess
from "../pages/auth/GoogleSuccess";

import MyProfile
from "../pages/profile/MyProfile";

import CourseDetail
from "../pages/Detail/CourseDetail";

/*
|--------------------------------------------------------------------------
| AUTH PAGES
|--------------------------------------------------------------------------
*/

import Login
from "../pages/auth/Login";

import Register
from "../pages/auth/Register";

import ForgotPassword
from "../pages/auth/ForgotPassword";

import ResetPassword
from "../pages/auth/ResetPassword";

/*
|--------------------------------------------------------------------------
| PROTECTED PAGES
|--------------------------------------------------------------------------
*/

// import Lesson
// from "../pages/Lesson";

/*
|--------------------------------------------------------------------------
| PROTECTED ROUTE
|--------------------------------------------------------------------------
*/

import ProtectedRoute
from "../components/ProtectedRoute";

export default function AppRoutes() {

  return (

      <BrowserRouter>

          <Routes>

              {/* MAIN LAYOUT */}
              <Route
                  element={<MainLayout />}
              >

                  {/* HOME */}
                  <Route
                      path="/"
                      element={<Home />}
                  />

                  {/* COURSES */}
                  <Route
                      path="/courses"
                      element={<Courses />}
                  />

                  {/* COURSE DETAIL */}
                  <Route
                      path="/CourseDetail/:id"
                      element={<CourseDetail />}
                  />

                  {/* BOOK */}
                  <Route
                      path="/book"
                      element={<Book />}
                  />

                  {/* INSTRUCTOR */}
                  <Route
                      path="/instructor"
                      element={<Instructor />}
                  />

                  {/* ABOUT */}
                  <Route
                      path="/about"
                      element={<About />}
                  />

                  {/* CATEGORY */}
                  <Route
                      path="/category"
                      element={<Category />}
                  />

                  {/* LOGIN */}
                  <Route
                      path="/login"
                      element={<Login />}
                  />

                  {/* REGISTER */}
                  <Route
                      path="/register"
                      element={<Register />}
                  />

                  {/* FORGOT PASSWORD */}
                  <Route
                      path="/forgot-password"
                      element={
                          <ForgotPassword />
                      }
                  />

                  {/* RESET PASSWORD */}
                  <Route
                      path="/reset-password/:token"
                      element={
                          <ResetPassword />
                      }
                  />

                    <Route

                    path="/google-success"

                    element={<GoogleSuccess />}
                    />

                    {/* MY PROFILE */}
                    <Route
                        path="/profile"
                        element={<MyProfile />}
                    />

                  {/* PROTECTED ROUTES */}
                  <Route
                      element={<ProtectedRoute />}
                  >
                

                      {/* LESSON */}
                      {/* <Route
                          path="/lesson/:id"
                          element={<Lesson />}
                      /> */}

                  </Route>

              </Route>

          </Routes>

      </BrowserRouter>
  );
}