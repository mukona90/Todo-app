import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

// AsyncStorage is React Native’s simple, promise-based API for persisting small bits of data on a user’s device. Think of it as the mobile-app equivalent of the browser’s localStorage, but asynchronous and cross-platform.

export interface ColorScheme {
  bg: string;
  surface: string;
  surfaceRaised: string;
  text: string;
  textMuted: string;
  border: string;
  primary: string;
  accent: string;
  success: string;
  warning: string;
  danger: string;
  shadow: string;
  gradients: {
    background: [string, string];
    surface: [string, string];
    primary: [string, string];
    accent: [string, string];
    success: [string, string];
    warning: [string, string];
    danger: [string, string];
    muted: [string, string];
    empty: [string, string];
  };
  backgrounds: {
    input: string;
    editInput: string;
  };
  statusBarStyle: "light-content" | "dark-content";
}

const lightColors: ColorScheme = {
  bg: "#f6f1e8",
  surface: "#fffaf0",
  surfaceRaised: "#ffffff",
  text: "#1f2933",
  textMuted: "#697586",
  border: "#e7dccb",
  primary: "#0f766e",
  accent: "#7c3aed",
  success: "#16a34a",
  warning: "#d97706",
  danger: "#dc2626",
  shadow: "#000000",
  gradients: {
    background: ["#f6f1e8", "#e7f3ef"],
    surface: ["#fffdf7", "#f2eadc"],
    primary: ["#14b8a6", "#0f766e"],
    accent: ["#a855f7", "#7c3aed"],
    success: ["#4ade80", "#16a34a"],
    warning: ["#fbbf24", "#d97706"],
    danger: ["#fb7185", "#dc2626"],
    muted: ["#d7cec0", "#9ca3af"],
    empty: ["#f8efe1", "#d7ede7"],
  },
  backgrounds: {
    input: "#fffcf5",
    editInput: "#ffffff",
  },
  statusBarStyle: "dark-content" as const,
};

const darkColors: ColorScheme = {
  bg: "#101114",
  surface: "#1a1d22",
  surfaceRaised: "#242833",
  text: "#f8fafc",
  textMuted: "#aab3c2",
  border: "#343a46",
  primary: "#2dd4bf",
  accent: "#c084fc",
  success: "#4ade80",
  warning: "#facc15",
  danger: "#fb7185",
  shadow: "#000000",
  gradients: {
    background: ["#101114", "#17201f"],
    surface: ["#242833", "#171a20"],
    primary: ["#2dd4bf", "#0f766e"],
    accent: ["#c084fc", "#7c3aed"],
    success: ["#4ade80", "#15803d"],
    warning: ["#fde047", "#ca8a04"],
    danger: ["#fb7185", "#be123c"],
    muted: ["#3b414f", "#242833"],
    empty: ["#242833", "#182422"],
  },
  backgrounds: {
    input: "#181b21",
    editInput: "#111318",
  },
  statusBarStyle: "light-content" as const,
};

interface ThemeContextType {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  colors: ColorScheme;
}

const ThemeContext = createContext<undefined | ThemeContextType>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // get the user's choice
    AsyncStorage.getItem("darkMode").then((value) => {
      if (value) setIsDarkMode(JSON.parse(value));
    });
  }, []);

  const toggleDarkMode = async () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    await AsyncStorage.setItem("darkMode", JSON.stringify(newMode));
  };

  const colors = isDarkMode ? darkColors : lightColors;

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleDarkMode, colors }}>
      {children}
    </ThemeContext.Provider>
  );
};

const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }

  return context;
};

export default useTheme;
