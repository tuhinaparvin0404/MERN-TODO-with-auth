import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        loadUser();
    }, []);

    const loadUser = async () => {
        if (localStorage.getItem('token')) {
            setAuthToken(localStorage.getItem('token'));
        }

        try {
            const res = await axios.get('http://localhost:5000/api/auth/me');
            setUser(res.data);
            setIsAuthenticated(true);
        } catch (err) {
            localStorage.removeItem('token');
            setAuthToken(null);
            setUser(null);
            setIsAuthenticated(false);
        }
        setLoading(false);
    };

    const register = async (formData) => {
        const config = {
            headers: {
                'Content-Type': 'application/json'
            }
        };

        try {
            const res = await axios.post('http://localhost:5000/api/auth/register', formData, config);
            localStorage.setItem('token', res.data.token);
            await loadUser();
        } catch (err) {
            console.error('Registration Error:', err);
            const msg = err.response?.data?.msg || err.message || 'Registration failed';
            throw msg;
        }
    };

    const login = async (formData) => {
        const config = {
            headers: {
                'Content-Type': 'application/json'
            }
        };

        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', formData, config);
            localStorage.setItem('token', res.data.token);
            await loadUser();
        } catch (err) {
            console.error('Login Error:', err);
            const msg = err.response?.data?.msg || err.message || 'Login failed';
            throw msg;
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setAuthToken(null);
        setUser(null);
        setIsAuthenticated(false);
    };

    const uploadAvatar = async (file) => {
        const formData = new FormData();
        formData.append('avatar', file);

        const config = {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        };

        try {
            const res = await axios.post('http://localhost:5000/api/users/upload-avatar', formData, config);
            setUser(res.data);
            return res.data;
        } catch (err) {
            console.error(err);
            throw err;
        }
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                isAuthenticated,
                register,
                login,
                logout,
                uploadAvatar
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

const setAuthToken = token => {
    if (token) {
        axios.defaults.headers.common['x-auth-token'] = token;
    } else {
        delete axios.defaults.headers.common['x-auth-token'];
    }
};
