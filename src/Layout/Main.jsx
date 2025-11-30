/**
 * Main Layout Component
 *
 * Wraps all pages with header (NavBar) and footer (Footer) components
 * Uses React Router Outlet to render nested routes
 */

import { Outlet } from "react-router-dom";
import Footer from "../Pages/Shared/Footer/Footer";
import NavBar from "../Pages/Shared/NavBar/NavBar";

const Main = () => {
  return (
    <div>
      <NavBar></NavBar>
      <Outlet></Outlet>
      <Footer></Footer>
    </div>
  );
};

export default Main;
