import {
    BrowserRouter,
    Routes,
    Route
  } from "react-router-dom"
  
  import MainLayout
  from "../layouts/MainLayout"
  import Courses from "../pages/Courses";
  import Login from "../pages/auth/Login";
  import Register from "../pages/auth/Register";
  import ResetPassword from "../pages/auth/ResetPassword";
  import Home
  from "../pages/public/Home"
  import ForgotPassword from "../pages/auth/ForgotPassword";
  
  export default function AppRoutes() {
  
    return (
  
      <BrowserRouter>
  
        <Routes>
  
          <Route
            element={<MainLayout />}
          >
  
            <Route
              path="/"
              element={<Home />}
            />
            
            <Route path="/register" element={<Register />} />

            <Route path="/login" element={<Login />} />

            <Route
                path="/forgot-password"
                element={<ForgotPassword />}
            />
            <Route
              path="/reset-password/:token"
              element={<ResetPassword />}
          />

          <Route
              path="/courses"
              element={<Courses />}
          />
          </Route>
  
        </Routes>
  
      </BrowserRouter>
    )
  }