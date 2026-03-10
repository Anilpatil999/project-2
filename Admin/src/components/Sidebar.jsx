import React, { useContext, useState } from "react";
import { Context } from "../main";
import { useNavigate, useLocation } from "react-router-dom";
import { TiHome } from "react-icons/ti";
import { FaUserDoctor } from "react-icons/fa6";
import { MdAddModerator, MdPayment } from "react-icons/md";
import { IoPersonAddSharp } from "react-icons/io5";
import { AiFillMessage } from "react-icons/ai";
import { FaUserFriends, FaPills, FaUserNurse } from "react-icons/fa";
import { RiLogoutBoxFill } from "react-icons/ri";
import { GiHamburgerMenu } from "react-icons/gi";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import axios from "axios";
import { toast } from "react-toastify";

const Sidebar = ({ collapsed, setCollapsed }) => {
  const [show, setShow] = useState(false);
  const [tooltip, setTooltip] = useState(null);
  const { isAuthenticated, setIsAuthenticated, setAdminToken } =
    useContext(Context);

  const navigate = useNavigate();
  const location = useLocation();

  // Navigation functions
  const gotoHome = () => {
    navigate("/");
    setShow(false);
  };
  const gotoDoctors = () => {
    navigate("/all-doctors");
    setShow(false);
  };
  const gotoPatients = () => {
    navigate("/all-patients");
    setShow(false);
  };
  const gotoMessages = () => {
    navigate("/all-messages");
    setShow(false);
  };
  const gotoMedicines = () => {
    navigate("/medicines");
    setShow(false);
  };
  const gotoAddDoctor = () => {
    navigate("/add-new/doctor");
    setShow(false);
  };
  const gotoAddAdmin = () => {
    navigate("/add-new/admin");
    setShow(false);
  };
  const gotoAddPharmacist = () => {
    navigate("/add-new/pharmacist");
    setShow(false);
  };

  // Logout
  const handleLogOut = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:3030/api/v1/user/logout-admin",
        { withCredentials: true }
      );
      toast.success(data.message);
      setIsAuthenticated(false);
      setAdminToken("");
      localStorage.removeItem("adminToken");
    } catch (error) {
      toast.error(error.response?.data?.message || "Logout failed");
    }
  };

  return (
    <>
      {/* Dark overlay when sidebar open (for mobile) */}
      {show && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 lg:hidden z-10"
          onClick={() => setShow(false)}
        />
      )}

     {/* Sidebar */}
<div
  className={`fixed top-0 left-0 h-full
  bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800
  shadow-2xl text-white border-r border-slate-700
  transform transition-all duration-700 ease-in-out z-50
  flex flex-col justify-center gap-4
  ${show ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0"}
  lg:translate-x-0 lg:opacity-100
  ${collapsed ? "lg:w-[70px]" : "lg:w-[200px]"}
  ${collapsed ? "p-3" : "p-6"}
  ${collapsed ? "transition-[width] duration-700 ease-in-out" : "transition-[width] duration-700 ease-in-out"}`}
  style={!isAuthenticated ? { display: "none" } : {}}
>
  {/* Toggle Button for Desktop */}
  <div className="hidden lg:flex justify-start mb-6">
    <button
      onClick={() => setCollapsed(!collapsed)}
      className="text-slate-300 hover:bg-slate-700 hover:text-white p-2 rounded-lg transition-colors duration-300"
    >
      {collapsed ? (
        <FaChevronRight className="text-lg transition-transform duration-500 transform hover:scale-110" />
      ) : (
        <FaChevronLeft className="text-lg transition-transform duration-500 transform hover:scale-110" />
      )}
    </button>
  </div>

  {/* Example Sidebar Item (You can keep your existing ones) */}
  <div
    className={`flex items-center cursor-pointer hover:bg-indigo-500 p-3 rounded-lg
      transition-all duration-500 ease-in-out
      ${collapsed ? "justify-center" : "space-x-4"}
      ${location.pathname === "/" ? "bg-indigo-600 shadow-lg" : ""}`}
    onClick={gotoHome}
    onMouseEnter={() => collapsed && setTooltip("Home")}
    onMouseLeave={() => setTooltip(null)}
  >
    <TiHome
      className={`text-2xl text-indigo-300 transition-transform duration-500 ${
        collapsed ? "translate-x-0" : "translate-x-0"
      }`}
    />
    {!collapsed && (
      <span
        className="text-sm font-semibold transition-opacity duration-700 ease-in-out"
        style={{ opacity: collapsed ? 0 : 1 }}
      >
        Home
      </span>
    )}
  </div>
  {/* Keep your other sidebar items here */}
        {/* Doctors */}
        <div
          className={`flex items-center cursor-pointer hover:bg-emerald-500 p-3 rounded-lg transition-all duration-300 ${collapsed ? "justify-center relative" : "space-x-4"} ${location.pathname === "/all-doctors" ? "bg-emerald-600 shadow-lg" : ""}`}
          onClick={gotoDoctors}
          onMouseEnter={() => collapsed && setTooltip('Doctors')}
          onMouseLeave={() => setTooltip(null)}
        >
          <FaUserDoctor className="text-2xl text-emerald-300" />
          {!collapsed && <span className="text-sm font-semibold">Doctors</span>}
        </div>

        {/* Add Admin */}
        <div
          className={`flex items-center cursor-pointer hover:bg-amber-500 p-3 rounded-lg transition-all duration-300 ${collapsed ? "justify-center relative" : "space-x-4"} ${location.pathname === "/add-new/admin" ? "bg-amber-600 shadow-lg" : ""}`}
          onClick={gotoAddAdmin}
          onMouseEnter={() => collapsed && setTooltip('Add Admin')}
          onMouseLeave={() => setTooltip(null)}
        >
          <MdAddModerator className="text-2xl text-amber-300" />
          {!collapsed && <span className="text-sm font-semibold">Add Admin</span>}
        </div>

        {/* Add Doctor */}
        <div
          className={`flex items-center cursor-pointer hover:bg-violet-500 p-3 rounded-lg transition-all duration-300 ${collapsed ? "justify-center relative" : "space-x-4"} ${location.pathname === "/add-new/doctor" ? "bg-violet-600 shadow-lg" : ""}`}
          onClick={gotoAddDoctor}
          onMouseEnter={() => collapsed && setTooltip('Add Doctor')}
          onMouseLeave={() => setTooltip(null)}
        >
          <IoPersonAddSharp className="text-2xl text-violet-300" />
          {!collapsed && <span className="text-sm font-semibold">Add Doctor</span>}
        </div>

        {/* Add Pharmacist */}
        <div
          className={`flex items-center cursor-pointer hover:bg-orange-500 p-3 rounded-lg transition-all duration-300 ${collapsed ? "justify-center relative" : "space-x-4"} ${location.pathname === "/add-new/pharmacist" ? "bg-orange-600 shadow-lg" : ""}`}
          onClick={gotoAddPharmacist}
          onMouseEnter={() => collapsed && setTooltip('Add Pharmacist')}
          onMouseLeave={() => setTooltip(null)}
        >
          <FaUserNurse className="text-2xl text-orange-300" />
          {!collapsed && <span className="text-sm font-semibold">Add Pharmacist</span>}
        </div>

        {/* Messages */}
        <div
          className={`flex items-center cursor-pointer hover:bg-rose-500 p-3 rounded-lg transition-all duration-300 ${collapsed ? "justify-center relative" : "space-x-4"} ${location.pathname === "/all-messages" ? "bg-rose-600 shadow-lg" : ""}`}
          onClick={gotoMessages}
          onMouseEnter={() => collapsed && setTooltip('Messages')}
          onMouseLeave={() => setTooltip(null)}
        >
          <AiFillMessage className="text-2xl text-rose-300" />
          {!collapsed && <span className="text-sm font-semibold">Messages</span>}
        </div>

        {/* Patients */}
        <div
          className={`flex items-center cursor-pointer hover:bg-sky-500 p-3 rounded-lg transition-all duration-300 ${collapsed ? "justify-center relative" : "space-x-4"} ${location.pathname === "/all-patients" ? "bg-sky-600 shadow-lg" : ""}`}
          onClick={gotoPatients}
          onMouseEnter={() => collapsed && setTooltip('Patients')}
          onMouseLeave={() => setTooltip(null)}
        >
          <FaUserFriends className="text-2xl text-sky-300" />
          {!collapsed && <span className="text-sm font-semibold">Patients</span>}
        </div>

        {/* Medicines */}
        <div
          className={`flex items-center cursor-pointer hover:bg-lime-500 p-3 rounded-lg transition-all duration-300 ${collapsed ? "justify-center relative" : "space-x-4"} ${location.pathname === "/medicines" ? "bg-lime-600 shadow-lg" : ""}`}
          onClick={gotoMedicines}
          onMouseEnter={() => collapsed && setTooltip('Medicines')}
          onMouseLeave={() => setTooltip(null)}
        >
          <FaPills className="text-2xl text-lime-300" />
          {!collapsed && <span className="text-sm font-semibold">Medicines</span>}
        </div>

        {/* Logout */}
        <div
          className={`flex items-center cursor-pointer hover:bg-red-500 p-3 rounded-lg transition-all duration-300 ${collapsed ? "justify-center relative" : "space-x-4"}`}
          onClick={handleLogOut}
          onMouseEnter={() => collapsed && setTooltip('Logout')}
          onMouseLeave={() => setTooltip(null)}
        >
          <RiLogoutBoxFill className="text-2xl text-red-300" />
          {!collapsed && <span className="text-sm font-semibold">Logout</span>}
        </div>
      </div>

      {/* Tooltip for collapsed sidebar */}
      {collapsed && tooltip && (
        <div className="fixed top-1/2 left-20 transform -translate-y-1/2 bg-slate-700 text-white px-3 py-2 rounded-lg shadow-xl text-sm font-medium z-60 lg:block hidden">
          {tooltip}
          <div className="absolute top-1/2 right-full transform -translate-y-1/2 border-4 border-transparent border-r-slate-700"></div>
        </div>
      )}

      {/* Hamburger button */}
      <div
        className="fixed top-4 left-4 p-3 z-50 bg-slate-800 rounded-lg shadow-xl lg:hidden border border-slate-600"
        style={!isAuthenticated ? { display: "none" } : {}}
      >
        <GiHamburgerMenu
          className="cursor-pointer text-slate-300 hover:text-white text-2xl transition-colors duration-300"
          onClick={() => setShow(!show)}
        />
      </div>
    </>
  );
};

export default Sidebar;
