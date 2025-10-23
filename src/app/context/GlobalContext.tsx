"use client";
import { createContext, useContext, useState, ReactNode } from "react";
import { FormData } from "../types";

type GlobalState = {
  data: FormData | null;
  setData: (value: FormData | null) => void;
};

const GlobalContext = createContext<GlobalState | undefined>(undefined);

export const GlobalContextProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [data, setData] = useState<FormData | null>(null);

  return (
    <GlobalContext.Provider value={{ data, setData }}>
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobalContext = () => {
  const context = useContext(GlobalContext);
  if (!context)
    throw new Error(
      "useGlobalContext must be used within GlobalContextProvider"
    );
  return context;
};
