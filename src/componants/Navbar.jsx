import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import { toast } from 'react-toastify';
import { useNavigate } from "react-router-dom";
import { IoIosNotifications, IoIosSearch } from "react-icons/io";
import api from "../api/api.jsx"
import { t } from "../helper/textHelper.js";


const Navbar = () => {
  const navigate = useNavigate();
  const { token, setToken, lang, setLang } = useContext(AppContext);


  const changeLanguage = async (lang) => {
    try {
      const response = await api.post(
        `/api/update-language?lang=${lang}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      localStorage.setItem("lang", lang);
      setLang(lang)
      toast.success(response.data.message);

    } catch (error) {

      toast.error("Language update failed");
    }
  };

  const logoutHandler = async () => {
    try {
      const response = await api.post("/api/logout")

    } catch (error) {
      console.error("Logout API failed", error);

    }
    finally {
      localStorage.removeItem("token");
      localStorage.removeItem("roles");
      localStorage.removeItem("permissions");
      localStorage.removeItem("expires_at");
      localStorage.removeItem("lang")

      navigate("/account");
      setToken(null);
    }

  };

  // useEffect(() => {
  //   if (!token) {
  //     logoutHandler()
  //   }
  // }, [token])
  
  useEffect(()=>{
const savedLng=localStorage.getItem("lang" || "en");
setLang(savedLng)
  },[])


  return (
    <nav className="w-full bg-black text-white shadow-md sticky top-0 z-50">

      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">

        {/* ================= LEFT (LOGO) ================= */}
        <h3
          onClick={() => navigate("/")}
          className="text-2xl font-bold cursor-pointer"
        >
          TaskZone
        </h3>

        {/* ================= CENTER MENU ================= */}
        <ul className=" md:flex items-center gap-8 text-sm font-medium">
          <li className="cursor-pointer hover:text-green-400">{t("HOME")}</li>
          <li className="cursor-pointer hover:text-green-400">{t("ABOUT")}</li>
          <li className="cursor-pointer hover:text-green-400">{t("CONTACT")}</li>
        </ul>

        {/* ================= SEARCH (DESKTOP) ================= */}
        <div className="md:flex items-center bg-white rounded-md overflow-hidden w-1/3">
          <input
            type="text"
            placeholder="Search..."
            className="w-full px-3 py-2 text-black outline-none"
          />

          <button
            className="px-3 py-2 bg-transparent text-gray-600
               hover:text-green-600 transition-colors duration-200"
          >
            <IoIosSearch size={20} />
          </button>
        </div>




        {/* ================= RIGHT ================= */}
        <div className="flex items-center gap-5">

          {/* Mobile Search Icon */}
          <button className="md:hidden">
            <IoIosSearch size={22} />
          </button>

          {/* Notification */}


          {/* Auth Section */}
          {token ? (
            <div className="flex items-center justify-center gap-4">
              <select
              value={lang}
                onChange={(e) => changeLanguage(e.target.value)}
                className="
    h-7 px-1
    text-sm font-medium text-gray-800
    bg-white border border-gray-300 rounded-md
    shadow-sm
    cursor-pointer
    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
    hover:border-gray-400
    transition
  "
              >
                <option value="en">🌐 English</option>
                <option value="hi">🇮🇳 हिंदी</option>
              </select>

              <button className="relative">
                <IoIosNotifications size={24} />
                <span className="absolute -top-1 -right-1 bg-red-600 text-xs rounded-full px-1">
                  8
                </span>
              </button>



              <div className="relative group">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                  alt="profile"
                  className="w-9 h-9 rounded-full border cursor-pointer"
                />

                {/* Dropdown */}
                <div className="absolute right-0 mt-2 w-44 bg-white text-black rounded-md shadow-lg
                              opacity-0 invisible group-hover:opacity-100 group-hover:visible
                              transition-all duration-200">
                  <button
                    onClick={() => navigate("/profile")}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    {t("PROFILE")}
                  </button>
                  <div className="border-t" />
                  <button
                    onClick={logoutHandler}
                    className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
                  >
                    {t("LOGOUT")}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex gap-3">
              {/* LOGIN */}
              <button
                onClick={() => {
                
                  navigate("/account");
                }}
       
              >
                Account
              </button>
            </div>



          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
