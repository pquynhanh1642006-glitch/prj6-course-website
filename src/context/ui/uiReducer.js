// src/context/ui/uiReducer.js

export const initialUIState = {
  theme: "light",

  isSidebarOpen: false,

  playerSettings: {
    volume: 1,
    playbackRate: 1,
    isMuted: false,
  },
};

export function uiReducer(state, action) {
  switch (action.type) {
    case "TOGGLE_THEME":
      return {
        ...state,
        theme: state.theme === "light" ? "dark" : "light",
      };

    case "OPEN_SIDEBAR":
      return {
        ...state,
        isSidebarOpen: true,
      };

    case "CLOSE_SIDEBAR":
      return {
        ...state,
        isSidebarOpen: false,
      };

    case "TOGGLE_SIDEBAR":
      return {
        ...state,
        isSidebarOpen: !state.isSidebarOpen,
      };

    case "UPDATE_PLAYER_SETTINGS":
      return {
        ...state,
        playerSettings: {
          ...state.playerSettings,
          ...action.payload,
        },
      };

    default:
      return state;
  }
}