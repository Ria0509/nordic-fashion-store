import { Outlet } from "react-router-dom";
import { Navbar } from "../components/NavBar";

export const MainLayout = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <Outlet />
    </div>
  );
};