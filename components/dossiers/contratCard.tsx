import { View, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/Feather';
import { ContratVente } from '@/types/ContratVente';
const ip_address = process.env.EXPO_PUBLIC_IP_ADDRESS;

const ContratCard = ({ onPress, contrat }: { onPress: () => void, contrat: ContratVente }) => {
    return (
        <TouchableOpacity onPress={onPress} className=' bg-primary p-2 my-2'>
            <View className='flex-row justify-center space-x-4 px-2 items-center'>
                <Image source={{ uri: `http://${ip_address}:3000${contrat.negociationAcc.proprieteNeg.image}` }} className='h-16 w-28' />
                <View className=' w-1/2'>
                    <Text className='text-white font-copse'>Maison n° : {contrat.negociationAcc.proprieteNegId} / C:{contrat.id}</Text>
                    <Text className='text-white font-copse mt-2'> Prix d'achat : {contrat.negociationAcc.prixUser} Ar </Text>
                    {/* <View className='w-20 h-6 mt-2 bg-yellow-400/20 items-center p-1  rounded-xl' ><Text className='text-yellow-400'> {contrat.etatVente} </Text></View> */}
                    {
                        contrat.etatVente == "non payé" &&
                        <Text className='text-yellow-600 w-[65%] bg-yellow-500/20 px-2 py-1 rounded-full mt-1 text-center font-copse'> {contrat.etatVente} </Text>
                    }
                    {
                        contrat.etatVente == "payé" &&
                        <Text className='text-green-600 w-[65%] bg-green-500/20 px-2 py-1 rounded-full  mt-1 text-center font-copse'> {contrat.etatVente} </Text>
                    }
                </View>
            </View>
        </TouchableOpacity >
    )
}

export default ContratCard 