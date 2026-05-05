import { View, Text, Button, FlatList } from 'react-native';
import React, { useRef, useState, useEffect } from 'react';
import ContratCard from '@/components/dossiers/contratCard';
import SlidingUpPanel from 'rn-sliding-up-panel';
import { GetContratVenteByUserId } from '@/data/getContratVente';
import { ContratVente } from '@/types/ContratVente';
import { useSession } from '@/providers/SessionProviders';

export default function PageContrat() {
    const [selectedContrat, setSelectedContrat] = useState<ContratVente | null>(null);
    const panelRef = useRef<SlidingUpPanel | null>(null);

    const handleCardPress = (contrat: ContratVente) => {
        setSelectedContrat(contrat);
        panelRef.current?.show();
    };
    const [data, setData] = useState<ContratVente[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    const { id } = useSession();

    const getContratVente = async () => {
        try {
            if (id) {
                const response = await GetContratVenteByUserId(id);
                console.log(response)
                setData(response);
            }

        } catch (error) {
            console.error('Error fetching tests:', error)
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getContratVente();
    }, []);
    return (
        <>
            <View className='bg-primary h-full flex-1'>
                <View className='flex-1 p-2'>
                    <View className='flex-row justify-start items-center space-x-1 p-1 mt-4 mb-2'>
                        <View className=' bg-gray-400/30 w-[70] h-8 items-center rounded-2xl p-2 '>
                            <Text className=' text-white'>Tous</Text>
                        </View>
                        <View className=' border-2 border-gray-400/30 w-[70] h-8 items-center rounded-2xl p-2'>
                            <Text className=' text-white'> Payé </Text>
                        </View>
                        <View className=' border-2 border-gray-400/30 w-[70] h-8 items-center rounded-2xl p-2'>
                            <Text className=' text-white'> Non Payé </Text>
                        </View>
                    </View>
                    {
                        loading ?
                            <View className='flex-1 justify-center items-center'>
                                <Text className="text-yellow-600">Loading...</Text>
                            </View>
                            :
                            <FlatList
                                data={data}
                                keyExtractor={({ id }) => id.toString()}
                                renderItem={({ item }) => (
                                    <ContratCard onPress={() => handleCardPress(item)} contrat={item} ></ContratCard>
                                )}
                            />
                    }
                </View>
            </View >
            <SlidingUpPanel ref={panelRef}>
                <View className='flex-1 bg-[#181520]'>
                    <Text>{selectedContrat?.id}</Text>
                    <Text>{selectedContrat?.etatVente}</Text>
                    <Button title="Hide" onPress={() => panelRef.current?.hide()} />
                </View>
            </SlidingUpPanel>
        </>



    )
}