"use client";

import { createContext, useContext, useState } from "react";

/**
 * @typedef {Object} AdminContextValue
 * @property {boolean} sidebarOpen
 * @property {import("react").Dispatch<import("react").SetStateAction<boolean>>} setSidebarOpen
 */

const AdminContext = createContext(
  /** @type {AdminContextValue} */ ({
    sidebarOpen: false,
    setSidebarOpen: () => {},
  })
);

/** @param {{ children: import("react").ReactNode }} props */
export function AdminProvider({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <AdminContext.Provider value={{ sidebarOpen, setSidebarOpen }}>
      {children}
    </AdminContext.Provider>
  );
}

export const useAdmin = () => useContext(AdminContext);
