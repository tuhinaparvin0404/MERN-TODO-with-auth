import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ThemeContext } from '../context/ThemeContext';
import { Menu, X, Sun, Moon, LogOut, User, CheckSquare, Palette } from 'lucide-react';
import { cn } from '../utils/cn';

const Navbar = () => {
    const { isAuthenticated, logout, user } = useContext(AuthContext);
    const { themeMode, toggleThemeMode, colorTheme, setColorTheme } = useContext(ThemeContext);
    const [isOpen, setIsOpen] = useState(false);
    const [isColorMenuOpen, setIsColorMenuOpen] = useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const themes = [
        { name: 'indigo', color: 'bg-indigo-600' },
        { name: 'emerald', color: 'bg-emerald-600' },
        { name: 'rose', color: 'bg-rose-600' },
        { name: 'amber', color: 'bg-amber-600' },
        { name: 'violet', color: 'bg-violet-600' },
    ];

    return (
        <nav className="bg-white dark:bg-gray-800 shadow-md transition-colors duration-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex">
                        <Link to="/" className="flex-shrink-0 flex items-center">
                            <CheckSquare className="h-8 w-8 text-primary" />
                            <span className="ml-2 text-xl font-bold text-gray-800 dark:text-white">MernTodo</span>
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center space-x-4">
                        {/* Color Theme Picker */}
                        <div className="relative">
                            <button
                                onClick={() => setIsColorMenuOpen(!isColorMenuOpen)}
                                className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700 focus:outline-none"
                                title="Change Color Theme"
                            >
                                <Palette size={20} />
                            </button>

                            {isColorMenuOpen && (
                                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg py-1 border border-gray-200 dark:border-gray-700 ring-1 ring-black ring-opacity-5">
                                    <div className="grid grid-cols-5 gap-2 p-2">
                                        {themes.map((t) => (
                                            <button
                                                key={t.name}
                                                onClick={() => {
                                                    setColorTheme(t.name);
                                                    setIsColorMenuOpen(false);
                                                }}
                                                className={cn(
                                                    "w-8 h-8 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-gray-800",
                                                    t.color,
                                                    colorTheme === t.name ? "ring-2 ring-gray-400 dark:ring-gray-500" : ""
                                                )}
                                                title={t.name.charAt(0).toUpperCase() + t.name.slice(1)}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Dark/Light Mode Toggle */}
                        <button
                            onClick={toggleThemeMode}
                            className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700 focus:outline-none"
                            title={themeMode === 'light' ? "Switch to Dark Mode" : "Switch to Light Mode"}
                        >
                            {themeMode === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                        </button>

                        {isAuthenticated ? (
                            <>
                                <Link to="/dashboard" className="text-gray-600 dark:text-gray-300 hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">Dashboard</Link>
                                <Link to="/history" className="text-gray-600 dark:text-gray-300 hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">History</Link>
                                <Link to="/profile" className="flex items-center text-gray-600 dark:text-gray-300 hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                    {user?.profileImage ? (
                                        <img src={`http://localhost:5000${user.profileImage}`} alt="Profile" className="h-6 w-6 rounded-full mr-2 object-cover" />
                                    ) : (
                                        <User className="h-5 w-5 mr-1" />
                                    )}
                                    Profile
                                </Link>
                                <button onClick={handleLogout} className="flex items-center text-red-500 hover:text-red-700 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                    <LogOut className="h-4 w-4 mr-1" />
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="text-gray-600 dark:text-gray-300 hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">Login</Link>
                                <Link to="/register" className="bg-primary text-white hover:bg-primary-dark px-4 py-2 rounded-md text-sm font-medium transition-colors">Register</Link>
                            </>
                        )}
                    </div>

                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
                        >
                            <span className="sr-only">Open main menu</span>
                            {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            <div className={cn("md:hidden", isOpen ? "block" : "hidden")}>
                <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                    <div className="flex items-center justify-between px-3 py-2">
                        <span className="text-gray-600 dark:text-gray-300 font-medium">Theme</span>
                        <div className="flex space-x-2">
                            {themes.map((t) => (
                                <button
                                    key={t.name}
                                    onClick={() => setColorTheme(t.name)}
                                    className={cn(
                                        "w-6 h-6 rounded-full",
                                        t.color,
                                        colorTheme === t.name ? "ring-2 ring-gray-400 dark:ring-gray-500" : ""
                                    )}
                                />
                            ))}
                        </div>
                    </div>
                    <button
                        onClick={toggleThemeMode}
                        className="w-full text-left flex items-center px-3 py-2 rounded-md text-base font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                        {themeMode === 'light' ? <Moon size={18} className="mr-2" /> : <Sun size={18} className="mr-2" />}
                        {themeMode === 'light' ? "Dark Mode" : "Light Mode"}
                    </button>
                    {isAuthenticated ? (
                        <>
                            <Link to="/dashboard" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:text-primary hover:bg-gray-50 dark:hover:bg-gray-700">Dashboard</Link>
                            <Link to="/history" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:text-primary hover:bg-gray-50 dark:hover:bg-gray-700">History</Link>
                            <Link to="/profile" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:text-primary hover:bg-gray-50 dark:hover:bg-gray-700">Profile</Link>
                            <button onClick={handleLogout} className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-red-500 hover:text-red-700 hover:bg-gray-50 dark:hover:bg-gray-700">Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:text-primary hover:bg-gray-50 dark:hover:bg-gray-700">Login</Link>
                            <Link to="/register" className="block px-3 py-2 rounded-md text-base font-medium text-primary hover:text-primary-dark hover:bg-gray-50 dark:hover:bg-gray-700">Register</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
