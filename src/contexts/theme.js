import {createContext, useContext } from "react";

export const ThemeContext = createContext({
    themeMode : "light",
    darkTheme: () => {},
    lightTheme: () => {},
});

export const ThemeProvider = ThemeContext.Provider; //variable ko export kr rahe hai

export default function useTheme(){  //Custom Hook 
    return useContext(ThemeContext)
}