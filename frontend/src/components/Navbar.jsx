import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useLogoutMutation } from "../redux/api/user";
import { ChevronDown } from "lucide-react";
import { logout } from "../redux/features/auth/authSlice";

const navbarItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { userInfo } = useSelector((state) => state.auth);

  const [logoutApi, { isLoading }] = useLogoutMutation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const dropdownRef = useRef(null);

  // ✅ Handle scroll effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      dispatch(logout()); // clear Redux state
      await logoutApi(); // API call in background
      navigate("/", { replace: true }); // redirect
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  const handleLinkClick = () => {
    setIsOpen(false);
    setOpenDropdown(null);
  };

  const toggleDropdown = (menu) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-gray-900/95 backdrop-blur-sm shadow-lg py-2"
          : "bg-gray-900 py-3"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center space-x-2 text-xl font-bold text-white hover:text-blue-400 transition-colors"
            onClick={handleLinkClick}
          >
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">C</span>
            </div>
            <span>Codveda</span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden md:flex items-center space-x-4"
            ref={dropdownRef}
          >
            {navbarItems.map((item, index) => (
              <Link
                key={index}
                to={item.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? "text-white bg-blue-700"
                    : "text-gray-300 hover:text-white hover:bg-gray-800"
                }`}
              >
                {item.name}
              </Link>
            ))}

            {!userInfo ? (
              <>
                <Link
                  to="/login"
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    location.pathname === "/login"
                      ? "text-white bg-blue-700"
                      : "text-gray-300 hover:text-white hover:bg-gray-800"
                  }`}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    location.pathname === "/register"
                      ? "text-white bg-blue-700"
                      : "text-gray-300 hover:text-white hover:bg-gray-800"
                  }`}
                >
                  Register
                </Link>
              </>
            ) : (
              <>
                {/* User welcome message */}
                <div className="text-sm text-gray-300 px-2">
                  Welcome, {userInfo.user.name || userInfo.user.email}
                </div>

                {/* ✅ Admin Only: Product Dropdown */}
                {userInfo.user.role === "admin" && (
                  <div className="relative">
                    <button
                      onClick={() => toggleDropdown("product")}
                      className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-300 hover:text-white hover:bg-gray-800 rounded-md transition-colors"
                    >
                      Product <ChevronDown size={16} />
                    </button>
                    {openDropdown === "product" && (
                      <div className="absolute mt-2 bg-white text-gray-800 rounded-lg shadow-md w-40 z-10">
                        <Link
                          to="/create-product"
                          className="block px-4 py-2 hover:bg-gray-100 rounded-t-lg"
                          onClick={handleLinkClick}
                        >
                          Create Product
                        </Link>
                        <Link
                          to="/view-product"
                          className="block px-4 py-2 hover:bg-gray-100 rounded-b-lg"
                          onClick={handleLinkClick}
                        >
                          View Products
                        </Link>
                      </div>
                    )}
                  </div>
                )}

                {/* ✅ Admin Only: Category Dropdown */}
                {/* {userInfo.user.role === "admin" && (
                  <div className="relative">
                    <button
                      onClick={() => toggleDropdown("category")}
                      className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-300 hover:text-white hover:bg-gray-800 rounded-md transition-colors"
                    >
                      Category <ChevronDown size={16} />
                    </button>
                    {openDropdown === "category" && (
                      <div className="absolute mt-2 bg-white text-gray-800 rounded-lg shadow-md w-40 z-10">
                        <Link
                          to="/create-category"
                          className="block px-4 py-2 hover:bg-gray-100 rounded-t-lg"
                          onClick={handleLinkClick}
                        >
                          Create Category
                        </Link>
                        <Link
                          to="/view-category"
                          className="block px-4 py-2 hover:bg-gray-100 rounded-b-lg"
                          onClick={handleLinkClick}
                        >
                          View Categories
                        </Link>
                      </div>
                    )}
                  </div>
                )} */}

                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  disabled={isLoading}
                  className="cursor-pointer px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-red-500 to-red-700 rounded-md hover:from-red-600 hover:to-red-800 transition-all disabled:opacity-50"
                >
                  {isLoading ? "Logging out..." : "Logout"}
                </button>
              </>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
          >
            {isOpen ? (
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        <div
          className={`md:hidden transition-all duration-300 ease-in-out ${
            isOpen ? "max-h-96 opacity-100 py-4" : "max-h-0 opacity-0 overflow-hidden"
          }`}
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gray-800 rounded-lg mt-2 shadow-xl">
            {navbarItems.map((item, index) => (
              <Link
                key={index}
                to={item.path}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  location.pathname === item.path
                    ? "text-white bg-blue-700"
                    : "text-gray-300 hover:text-white hover:bg-gray-700"
                }`}
                onClick={handleLinkClick}
              >
                {item.name}
              </Link>
            ))}

            {!userInfo ? (
              <>
                <Link
                  to="/login"
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                    location.pathname === "/login"
                      ? "text-white bg-blue-700"
                      : "text-gray-300 hover:text-white hover:bg-gray-700"
                  }`}
                  onClick={handleLinkClick}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                    location.pathname === "/register"
                      ? "text-white bg-blue-700"
                      : "text-gray-300 hover:text-white hover:bg-gray-700"
                  }`}
                  onClick={handleLinkClick}
                >
                  Register
                </Link>
              </>
            ) : (
              <>
                <div className="px-3 py-2 text-base font-medium text-white border-t border-gray-700 pt-4 mt-2">
                  Welcome, {userInfo.user.name || userInfo.user.email}
                </div>

                {/* ✅ Admin Only in Mobile */}
                {userInfo.user.role === "admin" && (
                  <>
                    <Link
                      to="/create-product"
                      className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-700"
                      onClick={handleLinkClick}
                    >
                      Create Product
                    </Link>
                    <Link
                      to="/create-category"
                      className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-700"
                      onClick={handleLinkClick}
                    >
                      Create Category
                    </Link>
                  </>
                )}

                <button
                  onClick={handleLogout}
                  disabled={isLoading}
                  className="cursor-pointer block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-700 disabled:opacity-50"
                >
                  {isLoading ? "Logging out..." : "Logout"}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
