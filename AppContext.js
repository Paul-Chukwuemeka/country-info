"use client";

import { createContext, useState } from "react";

export const AppContext = createContext(null);

export default function ContextProvider({ children }) {
  const [theme, setTheme] = useState(false);
  const [region,setRegion] = useState("");
  return (
    <AppContext.Provider value={{ theme, setTheme, region, setRegion }}
    
    >
      {children}
    </AppContext.Provider>
  );
}
