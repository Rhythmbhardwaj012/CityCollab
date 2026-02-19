import React, { useState } from "react";
import { FiMenu } from "react-icons/fi";
import { MdNotificationsNone } from "react-icons/md";
import { IoCloseOutline } from "react-icons/io5";
import { FaRegUserCircle } from "react-icons/fa";
import { Link } from 'react-router-dom';
import clsx from "clsx";

function Header() {
  const [isSideMenuOpen, setMenu] = useState(false);

  const navlinks = [
    {
      label: "Home",
      link: "/"
    },
    {
      label: "About",
      link: "/about"
    },
    {
      label: "Projects",
      link: "/projects"
    },
    {
      label: "Contact",
      link: "/contact"
    }
  ];

  return (
    <main>
      <nav className="header font-archivo flex justify-between items-center sticky top-0 px-8 md:px-16 py-6">
        {/* Left section: Logo and Menu Icon */}
        <div className="flex items-center gap-8">
          <section className="flex items-center gap-4">
            {/* menu */}
            <FiMenu
              onClick={() => setMenu(true)}
              className="text-3xl cursor-pointer lg:hidden"
            />
            {/* logo */}
            <Link to="/" className="text-4xl font-mono">
              <img src="/assets/urbansync_logo.png" className="w-44 pointer-events-none" alt="" />
            </Link>
          </section>
        </div>

        {/* Center section: Nav links */}
        <div className="flex-grow flex justify-center">
          <div className="hidden lg:-ml-20 lg:flex gap-8">
            {navlinks.map((link, index) => (
              <Link
                key={index}
                to={link.link}
                className="text-gray-500 hover:text-black"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Right section: Notification and User Icon */}
        <section className="flex items-center gap-4">
          {/* notification icon */}
          <MdNotificationsNone className="text-3xl cursor-pointer" />
          <Link to="/login">
            <FaRegUserCircle className="text-3xl cursor-pointer" />
          </Link>
        </section>

        {/* Sidebar mobile menu */}
        <div
          className={clsx(
            "fixed h-full w-screen lg:hidden bg-black/50 backdrop-blur-sm top-0 right-0 -translate-x-full transition-all",
            isSideMenuOpen && "translate-x-0"
          )}
        >
          <section className="text-black bg-white flex-col absolute left-0 top-0 h-screen p-8 gap-8 z-50 w-56 flex">
            <IoCloseOutline
              onClick={() => setMenu(false)}
              className="mt-0 mb-8 text-3xl cursor-pointer"
            />

            {navlinks.map((link, index) => (
              <Link key={index} to={link.link} className="text-lg text-left">
                {link.label}
              </Link>
            ))}
          </section>
        </div>
      </nav>
      <hr />
    </main>
  );
}

export default Header;
