import React, { useState } from "react";
import {
  LayoutDashboard,
  ListOrdered,
  Package,
  Users,
  Menu,
  User,
  LogOut,
  MoveLeft,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toggleComponent, toggleNavbar } from "../store/slices/extraSlice";
import { logout } from "../store/slices/authSlice";

const SideBar = () => {
  const [activeLink, setActiveLink] = useState(0);

  const links = [
    {
      icon: <LayoutDashboard />,
      title: "Dashboard",
    },
    {
      icon: <ListOrdered />,
      title: "Orders",
    },
    {
      icon: <Package />,
      title: "Products",
    },
    {
      icon: <Users />,
      title: "Users",
    },
    {
      icon: <User />,
      title: "Profile",
    },
  ];


  const { isNavbarOpened } = useSelector((state) => state.extra);
  const { isAuthenticated } = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <aside
      className={`${isNavbarOpened ? "left-[10px]" : "-left-full"
        } fixed w-64 h-[97.5%] rounded-xl bg-white z-10 mt-[10px] transition-all duration-300 shadow-lg p-4 flex flex-col justify-between md:left-[10px]`}
    >
      {/* Top Section */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Admin Panel</h2>

          <MoveLeft
            className="block md:hidden cursor-pointer"
            onClick={() => dispatch(toggleNavbar())}
          />
        </div>

        <nav className="space-y-2">
          {links.map((item, index) => (
            <button
              key={index}
              onClick={() => {
                setActiveLink(index);
                dispatch(toggleComponent(item.title));

                if (window.innerWidth < 768) {
                  dispatch(toggleNavbar());
                }
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${activeLink === index
                ? "bg-dark-gradient text-white"
                : "hover:bg-gray-100"
                }`}
            >
              {item.icon}
              <span>{item.title}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Bottom Section */}
      <button
        onClick={handleLogout}
        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-100 transition-all"
      >
        <LogOut size={20} />
        <span>Logout</span>
      </button>
    </aside>
  );
};

export default SideBar;