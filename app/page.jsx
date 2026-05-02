"use client";
import { useContext, useState } from "react";
import { AppContext } from "@/AppContext";

function Search() {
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
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function ChevronUp() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m18 15-6-6-6 6" />
    </svg>
  );
}

function ChevronDown() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function Filter() {
  const [open, setOpen] = useState(false);
  const { region, setRegion, theme } = useContext(AppContext);
  const regions = ["Africa", "America", "Asia", "Europe", "Oceania"];
  return (
    <div
      className={`w-50 duration-200 relative select-none h-12 rounded-md px-4 flex gap-4 items-center justify-between cursor-pointer ${theme ? "bg-gray-900 text-white" : "bg-white text-gray-800"} shadow`}
      onClick={() => setOpen(!open)}
    >
      <span className="text-md">{region ? region : "Filter by region"}</span>
      {open ? <ChevronUp /> : <ChevronDown />}
      {open && (
        <div
          className={`absolute top-13 right-0 ${theme ? "bg-gray-900 text-white" : "bg-white text-gray-800"} rounded-md shadow-md flex flex-col w-48`}
        >
          {regions.map((region) => (
            <span
              key={region}
              className={`px-4 py-2 ${theme ? "hover:bg-gray-800" : "hover:bg-gray-200"} cursor-pointer`}
              onClick={() => setRegion(region)}
            >
              {region}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

const Page = () => {
  const { theme, setTheme } = useContext(AppContext);

  return (
    <div
      className={`flex flex-1 duration-200 items-start pt-10 ${theme ? "bg-gray-800 text-white" : "bg-gray-100 text-gray-800"} py-4 justify-between items-center px-5`}
    >
      <div className="flex items-center w-full justify-between">
        <div
          className={`duration-200 flex shadow px-4 h-12 rounded-md w-100 text-sm select-none items-center justify-center gap-4 ${theme ? "bg-gray-900 text-white placeholder:text-white" : "bg-white text-gray-800 placeholder:text-gray-400"}`}
        >
          <Search />
          <input
            className="flex-1 h-full outline-none border-none"
            placeholder="Search for a country...."
            type="text"
          />
        </div>
        <Filter />
      </div>
    </div>
  );
};

export default Page;
