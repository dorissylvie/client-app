import { View, Text, Image } from 'react-native'
import React from 'react'
import IconFontAwesome from 'react-native-vector-icons/FontAwesome';
import IconOcticons from 'react-native-vector-icons/Octicons';
import { logo } from '@/constants/logo';

import { Link } from 'expo-router';

const Header = () => {
    return (
        <View className=' flex-row justify-between items-center p-2 bg-primary'>
            <View className=' flex justify-center items-center pl-3'>
                <Image source={logo} className="w-12 h-12" />
            </View>
            <View className='flex-row justify-between items-center p-2 space-x-5'>
                <Link href="/notifications" >
                    <IconOcticons name='bell' size={25} color='gray' />
                </Link>
                <Link href="/profil" >
                    <IconFontAwesome name='user' size={30} color='gray' />
                </Link>
            </View>
        </View >
    )
}
export default Header;