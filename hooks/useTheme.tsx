import { createContext, ReactNode, useContext, useState } from "react";

export interface ColorScheme {
  bg: string;
  surface: string;
  card: string;
  text: string;
  cardText: string;
  textMuted: string;
  border: string;
  primary: string;
  success: string;
  danger: string;
  warning: string;
  option: string;
  optionBorder: string;
  optionLetter: string;
  optionLetterBg: string;
  optionCorrectBg: string;
  optionWrongBg: string;
  progressTrack: string;
  buttonText: string;
  gradients: {
    background: [string, string];
    button: [string, string];
    progress: [string, string];
  };
  statusBarStyle: "light-content" | "dark-content";
}

// Karanlık tema: siyah zemin, sarı vurgular, beyaz kart
const darkColors: ColorScheme = {
  bg: "#0D0D0D",
  surface: "#161616",
  card: "#FFFFFF",
  text: "#FFFFFF",
  cardText: "#111111",
  textMuted: "#9A9A9A",
  border: "#2A2A2A",
  primary: "#FFD60A",
  success: "#3DDC84",
  danger: "#FF453A",
  warning: "#FFD60A",
  option: "#1C1C1C",
  optionBorder: "#3A3A3A",
  optionLetter: "#FFD60A",
  optionLetterBg: "#2A2A2A",
  optionCorrectBg: "#12351F",
  optionWrongBg: "#3A1412",
  progressTrack: "#262626",
  buttonText: "#111111",
  gradients: {
    background: ["#1A1A1A", "#000000"],
    button: ["#FFD60A", "#FFB800"],
    progress: ["#FFE45C", "#FFD60A"],
  },
  statusBarStyle: "light-content",
};

// Açık tema: beyaz / krem zemin, siyah yazı, sarı vurgular
const lightColors: ColorScheme = {
  bg: "#FFFDF2",
  surface: "#FFFFFF",
  card: "#FFFFFF",
  text: "#111111",
  cardText: "#111111",
  textMuted: "#6B6B6B",
  border: "#E8E2C8",
  primary: "#111111",
  success: "#1E9E4A",
  danger: "#E5372B",
  warning: "#111111",
  option: "#FFFFFF",
  optionBorder: "#1A1A1A",
  optionLetter: "#111111",
  optionLetterBg: "#FFD60A",
  optionCorrectBg: "#E4F8EA",
  optionWrongBg: "#FDE4E2",
  progressTrack: "#EFE8C8",
  buttonText: "#111111",
  gradients: {
    background: ["#FFFDF2", "#FFF3C4"],
    button: ["#FFD60A", "#FFB800"],
    progress: ["#FFE45C", "#FFC300"],
  },
  statusBarStyle: "dark-content",
};

interface ThemeContextType {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  colors: ColorScheme;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  const toggleDarkMode = () => setIsDarkMode((prev) => !prev);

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
    throw new Error("useTheme, ThemeProvider içinde kullanılmalıdır");
  }
  return context;
};

export default useTheme;
