import React from 'react'
import { GestureHandlerRootView } from "react-native-gesture-handler";
import {
    createMaterialTopTabNavigator,
    MaterialTopTabNavigationOptions,
    MaterialTopTabNavigationEventMap
} from '@react-navigation/material-top-tabs';

import { withLayoutContext } from 'expo-router';
import { ParamListBase, TabNavigationState } from '@react-navigation/native';

const { Navigator } = createMaterialTopTabNavigator();

export const MaterialTopTabs = withLayoutContext<
    MaterialTopTabNavigationOptions,
    typeof Navigator,
    TabNavigationState<ParamListBase>,
    MaterialTopTabNavigationEventMap
>(Navigator);

export default function DossierLayout() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <MaterialTopTabs
                screenOptions={{
                    tabBarStyle: { backgroundColor: '#1b1826', borderBottomColor: 'white' },
                    tabBarActiveTintColor: 'white',
                    tabBarIndicatorStyle: { backgroundColor: '#D9B23C' }
                }}
            >
                <MaterialTopTabs.Screen
                    name="negociations/index"
                    options={{
                        title: 'Negociations'
                    }}
                />
                <MaterialTopTabs.Screen
                    name="contrats/index"
                    options={{
                        title: 'Contrats'
                    }} />
            </MaterialTopTabs >
        </GestureHandlerRootView>

    )
}
