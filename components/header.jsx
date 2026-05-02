"use client";
import { AppContext } from "@/AppContext";
import { useContext } from "react";

function Moon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
    </svg>
  );
}

function Sun() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  );
}

const Header = () => {
  const { theme, setTheme } = useContext(AppContext);
  return (
    <div
      className={`flex duration-200 drop-shadow-md ${theme ? "bg-gray-800 text-white" : "bg-gray-100 text-gray-800"} py-4 justify-between items-center px-5`}
    >
      <h1 className="text-xl font-bold">Where in the world?</h1>

      <div
        className="flex text-md select-none items-center justify-center gap-2"
        onClick={() => setTheme(!theme)}
      >
        <Moon className="" />
        <span>Dark Mode</span>
      </div>
    </div>
  );
};

export default Header;
