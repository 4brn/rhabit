import { createContext, useContext, useState, useEffect } from 'react';
import { db } from '../lib/db';
import { createAccount, loginUser as dbLogin } from '../lib/db/account';

const AuthContext = createContext();

export function useAuth() {
    return useContext(AuthContext);
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for persisted session
        const checkSession = async () => {
            const uid = localStorage.getItem('rhabit_uid');
            if (uid) {
                try {
                    const foundUser = await db.accounts.get(uid);
                    if (foundUser) {
                        setUser(foundUser);
                    } else {
                        localStorage.removeItem('rhabit_uid');
                    }
                } catch (error) {
                    console.error("Session check failed:", error);
                }
            }
            setLoading(false);
        };

        checkSession();
    }, []);

    const signup = async (username, password, name) => {
        try {
            // Check if username exists
            const existing = await db.accounts.where('username').equals(username).first();
            if (existing) {
                throw new Error('Username already taken');
            }

            await createAccount(username, password, name);
            // Auto login after signup
            await login(username, password);
        } catch (error) {
            throw error;
        }
    };

    const login = async (username, password) => {
        try {
            const foundUser = await dbLogin(username, password);
            if (foundUser) {
                setUser(foundUser);
                localStorage.setItem('rhabit_uid', foundUser.uid);
                return true;
            } else {
                throw new Error('Invalid credentials');
            }
        } catch (error) {
            throw error;
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('rhabit_uid');
    };

    const value = {
        user,
        loading,
        signup,
        login,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
}
