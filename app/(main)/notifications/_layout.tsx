import { Stack } from 'expo-router';
import React from 'react'


export default function _layout() {

    return (
        <Stack screenOptions={{
            headerShown: true,
            headerStyle: {
                backgroundColor: '#1b1826'
            },
            headerTintColor: 'white',
        }}>
            <Stack.Screen name="index" options={{
                title: 'Notifications',
            }} />
        </Stack>
    )
}