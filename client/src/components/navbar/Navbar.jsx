import React, { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import AuthContext from "../../providers/AuthContext"

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  const navLinkStyles = ({ isActive }) =>
    `rounded-lg ${isActive ? "bg-primary text-primary-content" : "hover:bg-base-200"}`;

  const handleLogout = () => {
    logout()
      .then(() => console.log("Logged out successfully"))
      .catch((error) => console.error(error));
  };

  return (
    <div className="navbar bg-base-100/80 backdrop-blur-md sticky top-0 z-50 px-4 md:px-8 border-b border-base-200">
      {/* Brand Section */}
      <div className="navbar-start">
        <div className="dropdown">
          <label tabIndex={0} className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </label>
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
            <li><NavLink to="/product">Product</NavLink></li>
            <li><NavLink to="/features">Features</NavLink></li>
            <li><NavLink to="/community">Community</NavLink></li>
          </ul>
        </div>
        <Link to="/" className="flex items-center gap-2 cursor-pointer">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-primary-content font-black text-xl">
            E
          </div>
          <span className="text-xl font-bold tracking-tight hidden sm:block">EchoChat</span>
        </Link>
      </div>

      {/* Desktop Links */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-2 font-medium">
          <li><NavLink to="/product" className={navLinkStyles}>Product</NavLink></li>
          <li><NavLink to="/features" className={navLinkStyles}>Features</NavLink></li>
          <li><NavLink to="/pricing" className={navLinkStyles}>Pricing</NavLink></li>
          <li><NavLink to="/integrations" className={navLinkStyles}>Integrations</NavLink></li>
        </ul>
      </div>

      {/* Actions Section */}
      <div className="navbar-end gap-3">
        {user ? (
          /* User is Logged In */
          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost btn-circle avatar online">
              <div className="w-10 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                <img 
                  src={user?.photoURL || "https://ui-avatars.com/api/?name=" + user?.displayName} 
                  alt="profile" 
                />
              </div>
            </label>
            <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52 border border-base-200">
              <li className="px-4 py-2 font-semibold text-primary">
                {user?.displayName || "User"}
              </li>
              <div className="divider my-0 opacity-50"></div>
              <li><Link to="/dashboard">Dashboard</Link></li>
              <li><Link to="/settings">Settings</Link></li>
              <li>
                <button onClick={handleLogout} className="text-error">Logout</button>
              </li>
            </ul>
          </div>
        ) : (
          /* User is Logged Out */
          <>
            <Link to="/login" className="btn btn-ghost btn-sm hidden sm:inline-flex text-base-content/70">
              Sign In
            </Link>
            <Link to="/register" className="btn btn-primary btn-sm md:btn-md shadow-lg shadow-primary/20">
              Get Started
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;