import { SideBarLeftHome, SideBarRightHome } from "../components";
import { useEffect, useState } from "react";
import { usePortfolio } from "../hooks/usePortfolio";
import { HomeScrollUpButton } from "./components/HomeScrollUpButton";
import { ColorsThemeSelector } from "./components/ColorsThemeSelector";
import { ContactMeBlock } from "./components/ContactMeBlock";
import { initialState } from "../data/initialState";

export const AppLayout = ({ children }) => {
  const { handleInitialAppState } = usePortfolio();
  const [isHomeOnView, setIsHomeOnView] = useState(false);
  const [stateApp, setStateApp] = useState([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setStateApp(initialState.homeView);
    handleInitialAppState(stateApp);
  }, [stateApp]);

  useEffect(() => {
    const handleScroll = () => {
      const threshold = window.innerHeight * 0.5;
      setIsHomeOnView(window.scrollY >= threshold);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="app-layout flex justify-center relative">
      <SideBarLeftHome />

      {isHomeOnView && <ColorsThemeSelector />}

      {children}

      {isHomeOnView && <HomeScrollUpButton />}

      <SideBarRightHome />

      <ContactMeBlock />
    </div>
  );
};
