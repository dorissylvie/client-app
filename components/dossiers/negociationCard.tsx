import { View, Text, Image } from 'react-native'
import React from 'react';
import Icon from 'react-native-vector-icons/Feather';
import { Negociation } from '@/types/Negociation';
import { TouchableOpacity } from 'react-native';
const ip_address = process.env.EXPO_PUBLIC_IP_ADDRESS;

const NegociationCard = ({ negociation }: { negociation: Negociation }) => {
    return (
        <TouchableOpacity>
            <View className='border-b-2 border-b-slate-800/20 p-2 my-2 bg-primary'>
                {/* <Text className='text-white font-copse mb-2'> {negociation.proprieteNegId} </Text> */}
                <View className='flex-row justify-center space-x-4 px-2 items-center'>
                    <Image source={{ uri: `http://${ip_address}:3000${negociation.proprieteNeg.image}` }} className='h-16 w-28' />
                    <View className=' w-1/2'>
                        <Text className='text-white font-copse '>Prix : {negociation.proprieteNeg.prix} </Text>
                        <Text className='text-white font-copse mt-2'>Votre Prix : {negociation.prixUser} </Text>
                        <View className='w-20 h-6 mt-2 bg-yellow-400/20 items-center p-1  rounded-xl' ><Text className='text-yellow-400'>{negociation.etatNeg}</Text></View>
                    </View>
                </View>
            </View >
        </TouchableOpacity>
    )
}

export default NegociationCard