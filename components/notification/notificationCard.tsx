import { View, Text } from 'react-native'
import React from 'react'
import IconFeather from 'react-native-vector-icons/Feather';

export default function NotificationCard() {
    return (
        <View className='h-20 bg-gray-600/10 mt-2 flex-row justify-between items-center px-3'>
            <View className='h-12 w-12 rounded-full border bg-slate-600'></View>
            <View className=' w-4/5 px-2'>
                <Text className='text-white'>Votre prix pour la maison P001 a été accepté</Text>
            </View>
            <View className='flex justify-center items-center'>
                <View>
                    <Text className='text-white'>5h</Text>
                </View>
                <IconFeather name='more-vertical' size={23} color='gray' />
            </View>
        </View>
    )
}