import { useState, useEffect } from 'react';
import { registerRequest, loginRequest, verifyTokenRequest, logoutRequest } from '../api/auth';
import { AuthContext } from './UseAuthContext';

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [errors, setErrors] = useState([]);
    const [isAdmin, setIsAdmin] = useState(false);

    const signUp = async (user) => {
        try {
            const res = await registerRequest(user);
            setUser(res.data);
            setIsAuthenticated(true);
            setIsLoading(false);
            setIsAdmin(false);
            setErrors([]);
        } catch (error) {
            setErrors(error.response?.data?.message || []);
        }
    }; // fin del singup

    const signIn = async (user) => {
        try {
            const res = await loginRequest(user);
            setUser(res.data);
            setIsAuthenticated(true);
            setIsLoading(false);
            setIsAdmin(res.data.isAdmin);
            setErrors([]);
        } catch (error) {
            console.log(error.response?.data);
            setErrors(error.response?.data?.message || []);
        }
    }; // fin del signin

    // Borra los errores
    useEffect(() => {
        if (errors.length > 0) {
            const timer = setTimeout(() => {
                setErrors([]);
            }, 5000);

            return () => clearTimeout(timer);
        }
    }, [errors]);

    // useEffect para verificar la sesion del usuario
    useEffect(() => {
        async function checkLogin() {
            try {
                const res = await verifyTokenRequest();
                setIsAuthenticated(true);
                setUser(res.data);
                setIsAdmin(res.data.isAdmin);
            } catch (error) {
                setIsAuthenticated(false);
                setUser(null);
                setIsAdmin(false);
            } finally {
                setIsLoading(false);
            }
        }

        checkLogin();
    }, []); // Fin del useEffect para checklogin

    // Función para cerrar sesión
    const logOut = () => {
        logoutRequest();
        setIsAuthenticated(false);
        setUser(null);
        setIsAdmin(false);
        setIsLoading(true);
    }; // Fin del LogOut

    return (
        <AuthContext.Provider
            value={{
                signUp,
                user,
                isAuthenticated,
                errors,
                signIn,
                isLoading,
                isAdmin,
                logOut,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
