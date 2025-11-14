import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Theme {
  backgroundColor: string;
  textColor: string;
  buttonColor: string;
  buttonTextColor: string;
  inputBackground: string;
  inputTextColor: string;
  highlightColor: string; // for expiring items
}

const lightTheme: Theme = {
  backgroundColor: '#ffffff',
  textColor: '#000000',
  buttonColor: '#007bff',
  buttonTextColor: '#ffffff',
  inputBackground: '#f8f9fa',
  inputTextColor: '#000000',
  highlightColor: '#ffcccc', // light red for expiring
};

const darkTheme: Theme = {
  backgroundColor: '#121212',
  textColor: '#ffffff',
  buttonColor: '#bb86fc',
  buttonTextColor: '#000000',
  inputBackground: '#1e1e1e',
  inputTextColor: '#ffffff',
  highlightColor: '#ff6b6b', // darker red for expiring
};

interface ThemeContextType {
  theme: Theme;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const theme = isDarkMode ? darkTheme : lightTheme;

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <ThemeContext.Provider value={{ theme, isDarkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
