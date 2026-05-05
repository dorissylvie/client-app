import { SessionProvider } from '@/providers/SessionProviders';
import { Stack } from 'expo-router';
import React from 'react';


export default function _layout() {
    return (
        <SessionProvider>
            <Stack screenOptions={{
                headerShown: false
            }}>
                <Stack.Screen name="(tabs)" />
                <Stack.Screen name="notifications" />
                <Stack.Screen name="details" />
                <Stack.Screen name="profil" />
            </Stack>
        </SessionProvider>

    )
}