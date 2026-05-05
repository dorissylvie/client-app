import { Stack } from 'expo-router';
import React from 'react'



export default function _layout() {
    return (
        <>
            <Stack screenOptions={{
                headerShown: false,
            }}>
                <Stack.Screen name="signIn" options={{
                    title: 'SignIn',
                }} />

                <Stack.Screen name="signUpOne" options={{
                    title: 'SignUpOne'
                }} />

                <Stack.Screen name="signUpTwo" options={{
                    title: 'SignUpTwo'
                }} />
            </Stack>
        </>
    )
}