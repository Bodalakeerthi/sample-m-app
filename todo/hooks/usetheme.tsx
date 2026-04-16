import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

//async storeage is react-native simple,promise-based API for persisting  small bits od data in user's device.
//think of it as mobile equivalent of localStorage in web browser, but asynchronous and cross-platform.
export interface colorScheme{
    bg:string;
    text:string;
    textMuted:string;
    surface:string;
    border:string;
    primary:string;
    success:string;
    warning:string;
    danger:string;
    shadow:string;
    gradients:{
        background:[string,string];
        primary:[string,string];
        success:[string,string];
        warning:[string,string];
        danger:[string,string];
        muted:[string,string];
        empty:[string,string];
    };
    backgrounds:{
        input:string;
        editInput:string;
    };
    statusBarStyle:"light-content" | "dark-content";

}
const lightColors: colorScheme = {
    bg: '#ffffff',
    text: '#000000',
    textMuted: '#666666',
    surface: '#f5f5f5',
    border: '#cccccc',
    primary: '#007bff',
    success: '#28a745',
    warning: '#ffc107',
    danger: '#dc3545',
    shadow: 'rgba(0, 0, 0, 0.1)',
    gradients: {
        background: ['#ffffff', '#f8f9fa'],
        primary: ['#007bff', '#0056b3'],
        success: ['#28a745', '#1e7e34'],
        warning: ['#ffc107', '#d39e00'],
        danger: ['#dc3545', '#a71d2a'],
        muted: ['#6c757d', '#545b62'],
        empty: ['#ffffff', '#ffffff']
    },
    backgrounds: {
        input: '#f8f9fa',
        editInput: '#e9ecef'
    },
    statusBarStyle: 'dark-content'
};

const darkColors: colorScheme = {
    bg: '#1e293b',
    text: '#ffffff',
    textMuted: '#cccccc',
    surface: '#2d3748',
    border: '#4a5568',
    primary: '#4299e1',
    success: '#48bb78',
    warning: '#f6e05e',
    danger: '#f56565',
    shadow: 'rgba(255, 255, 255, 0.1)',
    gradients: {
        background: ['#1e293b', '#2d3748'],
        primary: ['#4299e1', '#3182ce'],
        success: ['#48bb78', '#38a169'],
        warning: ['#f6e05e', '#d69e2e'],
        danger: ['#f56565', '#e53e3e'],
        muted: ['#4a5568', '#2d3748'],
        empty: ['#1e293b', '#1e293b']
    },
    backgrounds: {
        input: '#2d3748',
        editInput: '#4a5568'
    },
    statusBarStyle: 'light-content'
};

interface ThemeContextType{
    isDarkMode:boolean;
    toggleDarkMode:()=>void;
    colors:colorScheme;
}

const ThemeContext =createContext<undefined|ThemeContextType>( undefined ); 

export const ThemeProvider=({children}:{children:ReactNode})=>{
    const [isDarkMode,setIsDarkMode]=useState(false);

   useEffect(()=>{
   AsyncStorage.getItem('isDarkMode').then((value)=>{
    if(value) setIsDarkMode(JSON.parse(value));});
   },[]);

   const toggleDarkMode= async()=>{
    const newMode=!isDarkMode;
    setIsDarkMode(newMode);
    await AsyncStorage.setItem('isDarkMode',JSON.stringify(newMode));
   }
   const colors=isDarkMode?darkColors:lightColors;

   return(
    <ThemeContext.Provider value={{isDarkMode,toggleDarkMode,colors}}>
        {children}
    </ThemeContext.Provider>
   );
}


const useTheme=()=> {
    
    const context=useContext(ThemeContext);
    if(!context) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
}

export default useTheme;