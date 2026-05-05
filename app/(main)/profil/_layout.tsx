import { Stack } from 'expo-router';
import React from 'react'


export default function _layout() {

    return (
        <Stack screenOptions={{
            headerShown: false,
            headerStyle: {
                backgroundColor: '#1b1826'
            },
            headerTintColor: 'white',
        }}>
            <Stack.Screen name="index" options={{
                title: 'Profil',
            }} />
        </Stack>
    )
}