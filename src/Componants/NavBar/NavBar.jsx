import React from "react";
import { CiMenuBurger, CiSearch, CiUser } from "react-icons/ci";
import { FaRegHeart } from "react-icons/fa";
import { IoMdCheckmark } from "react-icons/io";
import { IoCartOutline, IoInformationOutline } from "react-icons/io5";
import { PiArmchairLight } from "react-icons/pi";
import { Link, NavLink } from "react-router-dom";

const NavBar = () => {
  return (
    <div>

        {/* top navbar */}
      <div className="navbar_top flex items-center justify-center bg-[#272343] h-[40px] w-full">
        <div className="lg:container flex items-center justify-between">
          <p className="text-sm font-inter font-normal text-white capitalize flex items-center gap-2">
            <IoMdCheckmark /> Free on all order over 50$
          </p>

          <div className="navBar-top-right flex items-center gap-6">
            <select
              defaultValue="Server location"
              className="bg-none text-white h-[30px] w-[70px] text-sm font-inter font-normal capitalize"
            >
              <option>eng</option>
              <option>bangla</option>
            </select>

            <button>
              <Link className="text-sm text-white font-inter font-normal capitalize">
                Fags
              </Link>
            </button>
            <button>
              <Link className="flex items-center justify-center gap-1 text-sm text-white font-inter font-normal capitalize">
                <IoInformationOutline />
                Need help!
              </Link>
            </button>
          </div>
        </div>
      </div>

      {/* middel nav bar */}
      <div className="navBar-middel flex items-center justify-center bg-[#f0f2f3] w-full h-[70px]">
        <div className="lg:container grid grid-cols-3 items-center">
          <div className="logo-wrapper">
            <Link
              to="/"
              className="text-3xl text-black font-inter font-medium capitalize flex items-center gap-2"
            >
              <PiArmchairLight size="2rem" color="#029fae" />
              Comforty
            </Link>
          </div>

          <div className="search-box">
            <form action="#" className="max-w-[443px] h-11 relative">
              <input
                type="text"
                placeholder="Search here..."
                className="w-full h-full bg-white rounded-lg pl-4 "
              />
              <button>
                <CiSearch
                  size="22px"
                  color="#272343"
                  className="absolute bottom-3 right-2"
                />
              </button>
            </form>
          </div>

          {/* nav bar middel right  */}
          <div className="navBar-middel-right flex items-center gap-6 justify-center">
            <button className="btn capitalize flex items-center gap-1.5 bg-white px-2 py-1 rounded-sm">
              <IoCartOutline size="20px" /> Cart{" "}
              <div className="badge badge-sm bg-[#029fae]">2</div>
            </button>

            <button className="btn capitalize">
              <FaRegHeart size="18px" />
            </button>

            <div className="dropdown dropdown-start">
              <div tabIndex={0} role="button" className="btn m-1">
                <CiUser size="20px" />
              </div>
              <ul
                tabIndex="-1"
                className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
              >
                <li>
                  <Link>Account</Link>
                </li>
                <li>
                  <Link>Log out</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* nav bar bottom */}
      <div className="navBar_Bottom flex items-center justify-center w-full h-[65px] bg-white border-b-[#1px] border-[#e1e3e5]">
        <div className="lg:container flex items-center justify-between">
          <div className="navBar_bottom_left flex items-center gap-8">
            {/* drop down for all categories */}
            <div className="dropdown dropdown-start">
              <div
                tabIndex={0}
                role="button"
                className="btn m-1 flex items-center gap-5 capitalize"
              >
                <CiMenuBurger /> All Categories
              </div>
              <ul
                tabIndex="-1"
                className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
              >
                <li>
                  <a>Chair</a>
                </li>
                <li>
                  <a>Pant</a>
                </li>
                <li>
                  <a>Shirt</a>
                </li>
                <li>
                  <a>T-Shirt</a>
                </li>
                <li>
                  <a>Jacet</a>
                </li>
              </ul>
            </div>

            {/* nav button */}
            <nav className="flex items-center gap-8">
              <NavLink
                to="/"
                className="text-sm text-[#029fae] font-inter font-medium capitalize"
              >
                Home
              </NavLink>
              <NavLink
                to="/"
                className="text-sm font-inter font-medium capitalize hover:text-[#029fae]"
              >
                Shop
              </NavLink>
              <NavLink
                to="/"
                className="text-sm font-inter font-medium capitalize hover:text-[#029fae]"
              >
                Product
              </NavLink>
              <NavLink
                to="/"
                className="text-sm font-inter font-medium capitalize hover:text-[#029fae]"
              >
                Pages
              </NavLink>
              <NavLink
                to="/"
                className="text-sm font-inter font-medium capitalize hover:text-[#029fae]"
              >
                About
              </NavLink>
            </nav>
          </div>

          <div className="navBar-bottom-right">
            <p className="text-sm text-[#636270] font-inter font-normal capitalize">Contact <span className="text-[#272343]">(808)555-0111</span></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
