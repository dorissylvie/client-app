import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '@/types/User';
import { GetUserByUsername } from '@/data/getUser';


interface SessionContextType {
    id: number | null,
    username: string | null
    loading: boolean,
    updateUsername: (newUsername: string) => Promise<void>
}

const SessionContext = createContext<SessionContextType>({
    id: null,
    username: null,
    loading: true,
    updateUsername: async () => { }
});


export const SessionProvider = ({ children }: { children: ReactNode }) => {

    const [id, setId] = useState<number | null>(null);
    const [username, setUsername] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsername = async () => {
            try {
                const storedUsername = await AsyncStorage.getItem('username');
                if (storedUsername) {
                    const response = await GetUserByUsername(storedUsername);
                    console.log("data fetch", response);
                    setId(response.id);
                    setUsername(response.username);
                }
            } catch (error) {
                console.error('Error fetching username:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchUsername();
    }, []);

    const updateUsername = async (newUsername: string) => {
        try {
            await AsyncStorage.setItem('username', newUsername);
            setUsername(newUsername);
        } catch (error) {
            console.error('Error updating username:', error);
        }
    };

    return (
        <SessionContext.Provider value={{ id, username, loading, updateUsername }}>
            {children}
        </SessionContext.Provider>
    );
};

export const useSession = () => useContext(SessionContext);