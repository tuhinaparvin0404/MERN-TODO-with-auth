import { createContext, useState, useEffect } from 'react';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    // Theme Mode: 'light' | 'dark'
    const [themeMode, setThemeMode] = useState(() => {
        const savedMode = localStorage.getItem('themeMode');
        if (savedMode) return savedMode;
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    });

    // Color Theme: 'indigo' | 'emerald' | 'rose' | 'amber' | 'violet'
    const [colorTheme, setColorTheme] = useState(() => {
        return localStorage.getItem('colorTheme') || 'indigo';
    });

    useEffect(() => {
        const root = document.documentElement;

        // Handle Dark Mode
        if (themeMode === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
        localStorage.setItem('themeMode', themeMode);

        // Handle Color Theme
        // Remove old theme data attribute
        root.setAttribute('data-theme', colorTheme);
        localStorage.setItem('colorTheme', colorTheme);

    }, [themeMode, colorTheme]);

    const toggleThemeMode = () => {
        setThemeMode(prev => prev === 'light' ? 'dark' : 'light');
    };

    return (
        <ThemeContext.Provider value={{ themeMode, toggleThemeMode, colorTheme, setColorTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};
