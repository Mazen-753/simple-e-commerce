import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import NavBar from "../Componants/NavBar/NavBar";
import Home from "../Pages/Home/Home";
import Login from "../Pages/Auth/Login/Login";
import Register from "../Pages/Auth/Register/Register";
import Error from "../Pages/Error/Error";
import Auth from "../Pages/Auth/Auth";
import AuthCheck from "../AuthCheck/AuthCheck";
import Footer from "../Componants/Footer/Footer";

const MainLayout = () => {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route
          path="/"
          element={
            <AuthCheck>
              <Home />
            </AuthCheck>
          }
        />
        <Route path="auth" element={<Auth />}>
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>

        {/* Not Found Page */}
        <Route path="*" element={<Error />} />
      </Routes>
      {/* Footer */}
      <Footer />
    </BrowserRouter>
  );
};

export default MainLayout;
