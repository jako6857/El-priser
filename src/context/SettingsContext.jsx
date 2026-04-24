import { createContext, useState, useEffect } from "react";

export const SettingsContext = createContext();

export function SettingsProvider({ children }) {
  const [region, setRegion] = useState("DK2");
  const [includeVAT, setIncludeVAT] = useState(false);

  useEffect(() => {
    const savedRegion = localStorage.getItem("region");
    const savedVAT = localStorage.getItem("vat");

    if (savedRegion) setRegion(savedRegion);
    if (savedVAT) setIncludeVAT(savedVAT === "true");
  }, []);

  useEffect(() => {
    localStorage.setItem("region", region);
  }, [region]);

  useEffect(() => {
    localStorage.setItem("vat", includeVAT);
  }, [includeVAT]);

  return (
    <SettingsContext.Provider
      value={{
        region,
        setRegion,
        includeVAT,
        setIncludeVAT,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}