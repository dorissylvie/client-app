import { Tabs } from 'expo-router';
import React from 'react';
import { View, Text } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

import Header from '@/components/header';

export default function TabLayout() {
  return (
    <>
      <Header></Header>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle:
          {
            backgroundColor: '#1b1826',
            height: 80,
            paddingBottom: 20,
            margin: 0,
            borderTopWidth: 0
          },
          tabBarActiveTintColor: '#D9B23C',
        }}>
        <Tabs.Screen
          name="accueil"
          options={{
            title: 'Accueil',
            tabBarIcon: ({ color }) => {
              return <Icon name="home" size={25} color={color} />
            },
            tabBarLabelStyle: { fontSize: 13, fontFamily: 'Copse' }
          }}
        />
        <Tabs.Screen
          name="search/index"
          options={{
            tabBarLabel: 'Rechercher',
            tabBarIcon: ({ color }) => {
              return <Icon name="search" size={25} color={color} />
            },
            tabBarLabelStyle: { fontSize: 13, fontFamily: 'Copse' }
          }}
        />
        <Tabs.Screen
          name="favoris/index"
          options={{
            tabBarLabel: 'Favoris',
            tabBarIcon: ({ color }) => {
              return <Icon name="heart" size={25} color={color} />
            },
            tabBarLabelStyle: { fontSize: 13, fontFamily: 'Copse' }
          }}
        />
        <Tabs.Screen
          name="dossiers"
          options={{
            tabBarLabel: 'Dossiers',
            tabBarIcon: ({ color }) => {
              return <Icon name="folder" size={25} color={color} />
            },
            tabBarLabelStyle: { fontSize: 13, fontFamily: 'Copse' }
          }}
        />
      </Tabs >
    </>

  );
}
