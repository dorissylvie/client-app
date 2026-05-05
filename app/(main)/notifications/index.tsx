import { View, Text } from 'react-native'
import React from 'react'
import NotificationCard from '@/components/notification/notificationCard';

export default function PageNotification() {
    return (
        <View className='flex-1 h-full w-full bg-[#0d0117] px-4'>
            <Text className='text-slate-400 mt-4'>Nouveau</Text>
            <NotificationCard></NotificationCard>
            <NotificationCard></NotificationCard>
            <NotificationCard></NotificationCard>

            <Text className='text-slate-400 mt-4'> Plutôt </Text>
            <NotificationCard></NotificationCard>
        </View>
    )
}