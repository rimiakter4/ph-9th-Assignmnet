// import React from 'react';

// const Toggle = () => {
//     return (
      
//     );
// };

// export default Toggle;
import React, { useState, useEffect } from "react";

const Toggle = () => {
  const [darkMode, setDarkMode] = useState(false);

  // Load theme from localStorage (optional)
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") setDarkMode(true);
  }, []);

  // Apply theme to document body
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <div className="flex justify-center items-center mt-6">
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="px-6 py-2 rounded-full bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 shadow-md hover:scale-105 transition"
      >
        {darkMode ? "Switch to Light Mode 🌞" : "Switch to Dark Mode 🌙"}
      </button>
    </div>
  );
};

export default Toggle;
