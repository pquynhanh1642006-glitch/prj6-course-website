// src/context/ui/UIContext.jsx

import {
  createContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";

import {
  initialUIState,
  uiReducer,
} from "./uiReducer.js";

export const UIContext = createContext(null);

function UIProvider({ children }) {
  const [state, dispatch] = useReducer(
    uiReducer,
    initialUIState,
  );

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      state.theme,
    );
  }, [state.theme]);

  const toggleTheme = () => {
    dispatch({
      type: "TOGGLE_THEME",
    });
  };

  const openSidebar = () => {
    dispatch({
      type: "OPEN_SIDEBAR",
    });
  };

  const closeSidebar = () => {
    dispatch({
      type: "CLOSE_SIDEBAR",
    });
  };

  const toggleSidebar = () => {
    dispatch({
      type: "TOGGLE_SIDEBAR",
    });
  };

  const updatePlayerSettings = (settings) => {
    dispatch({
      type: "UPDATE_PLAYER_SETTINGS",
      payload: settings,
    });
  };

  const contextValue = useMemo(
    () => ({
      theme: state.theme,
      isSidebarOpen: state.isSidebarOpen,
      playerSettings: state.playerSettings,

      toggleTheme,
      openSidebar,
      closeSidebar,
      toggleSidebar,
      updatePlayerSettings,
    }),
    [
      state.theme,
      state.isSidebarOpen,
      state.playerSettings,
    ],
  );

  return (
    <UIContext.Provider value={contextValue}>
      {children}
    </UIContext.Provider>
  );
}

export default UIProvider;