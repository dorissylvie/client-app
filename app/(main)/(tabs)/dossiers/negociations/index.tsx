import { View, Text, FlatList, Animated, TouchableOpacity, Alert, TextInput, ActivityIndicator } from 'react-native';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useFocusEffect } from 'expo-router';

import NegociationCard from '@/components/dossiers/negociationCard';
import { Negociation } from '@/types/Negociation';
import { GetNegociationsByUserId } from '@/data/getNegociation';
import { useSession } from '@/providers/SessionProviders';

import Swipeable from "react-native-gesture-handler/Swipeable";
import AntDesign from '@expo/vector-icons/AntDesign';
const ip_address = process.env.EXPO_PUBLIC_IP_ADDRESS;
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import SlidingUpPanel from 'rn-sliding-up-panel';


export default function PageNegociation() {
    const [data, setData] = useState<Negociation[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    const [selectedId, setSelectedId] = useState<string>();
    const [nouvPrixUser, setNouvPrixUser] = useState<string>();
    const [loadingButton, setLoadingButton] = useState<boolean>(false);
    const { id } = useSession();

    const panelRef = useRef<SlidingUpPanel | null>(null);

    const getNegociations = async () => {
        try {
            if (id) {
                const response = await GetNegociationsByUserId(id);
                setData(response);
            }
        } catch (error) {
            console.error('Error fetching tests:', error)
        } finally {
            setLoading(false);
        }
    }

    useFocusEffect(
        useCallback(() => {
            let isActive = true;
            getNegociations();
            return () => {
                isActive = false
            }
        }, [])
    );

    // useEffect(() => {
    //     getNegociations();
    // }, []);

    useEffect(() => {
        if (selectedId) {
            setSelectedId(selectedId);
        }
    }, [selectedId]);

    const handleSelectedId = (id: string) => {
        setSelectedId(id);
    };

    const handleDeleteNegociation = () => {
        Alert.alert(
            "Confirmation de suppression du " + selectedId,
            "Êtes-vous sûr de vouloir supprimer cette propriété ?",
            [
                { text: "Non", onPress: () => console.log("Suppression annulée"), style: "cancel" },
                {
                    text: "Oui",
                    onPress: async () => {
                        try {
                            const response = await fetch(`http://${ip_address}:3000/negociations/${selectedId}`, {
                                method: "DELETE",
                                headers: { "Content-Type": "application/json" }
                            });
                            console.log(`http://${ip_address}/negociations/${selectedId}`)
                            const data = await response.json();
                            if (response.status === 200) {
                                Alert.alert("Négociation annulée");
                            } else {
                                Alert.alert("Une erreur s'est survenu pendant la suppression . Nous vous invitions à recommencer l'opération ");
                            }
                        } catch (error) {
                            console.log(error)
                        } finally {
                            getNegociations()
                        }
                    }
                }
            ]
        );
    };

    const handleNouvPropositionPrix = async () => {
        setLoadingButton(true)
        try {
            const response = await fetch(`http://${ip_address}:3000/negociationPrix`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    id: selectedId,
                    prixUser: nouvPrixUser
                }),
            });
            console.log(`http://${ip_address}:3000/negociationPrix et ${selectedId} et ${nouvPrixUser}`)
            const data = await response.json();
            if (response.status === 200) {
                Alert.alert("Votre nouvelle proposition a bien été envoyée.");
            } else {
                Alert.alert("Une erreur s'est survenu pendant l'envoi de votre proposition . Nous vous invitions à recommencer l'opération ");
            }
        } catch (error) {
            console.log(error)
        } finally {
            setLoadingButton(false)
            getNegociations()
            panelRef.current?.hide();
        }
    }

    const actionFromRight = (progress: Animated.AnimatedInterpolation<number>, dragX: Animated.AnimatedInterpolation<string | number>) => {
        const scale = dragX.interpolate({
            inputRange: [-100, 0],
            outputRange: [1, 0],
            extrapolate: 'clamp',
        });
        const opacity = progress.interpolate({
            inputRange: [0, 1],
            outputRange: [0, 1],
        });
        return (
            <Animated.View className="flex-row h-full justify-center items-end" style={[{ transform: [{ scale }], opacity: opacity }]} >
                <TouchableOpacity
                    className=" h-full w-16 justify-center items-center "
                    onPress={handleDeleteNegociation}
                >
                    <Animated.View
                        className="flex-1 justify-center items-center space-y-2"
                        style={[{ transform: [{ scale }], opacity: opacity }]}
                    >
                        <MaterialCommunityIcons name="trash-can" size={24} color="red" />
                        <Text className="text-red-500">Annuler</Text>
                    </Animated.View>
                </TouchableOpacity>
                <TouchableOpacity
                    className="h-full w-16"
                    onPress={() => {
                        panelRef.current?.show();
                    }}
                >
                    <Animated.View
                        className="flex-1 justify-center items-center space-y-2"
                        style={[{ transform: [{ scale }], opacity: opacity }]}
                    >
                        <MaterialIcons name="edit" size={28} color="yellow" />
                        <Text className=" text-yellow-500">Editer</Text>
                    </Animated.View>
                </TouchableOpacity>
            </Animated.View>
        )
    }

    return (
        <>
            <View className='bg-primary h-full flex-1'>
                <View className='flex-row justify-start items-center space-x-1 p-1 mt-4 mb-2'>
                    <View className=' bg-gray-400/30 w-[70] h-8 items-center rounded-2xl p-2'>
                        <Text className=' text-white'>Tous</Text>
                    </View>
                    <View className=' border-2 border-gray-400/30 w-[70] h-8 items-center rounded-2xl p-2'>
                        <Text className=' text-white'> Accepté </Text>
                    </View>
                    <View className=' border-2 border-gray-400/30 w-[70] h-8 items-center rounded-2xl p-2'>
                        <Text className=' text-white'> En Cours </Text>
                    </View>
                    <View className=' border-2 border-gray-400/30 w-[70] h-8 items-center rounded-2xl p-2'>
                        <Text className=' text-white '> Refusé </Text>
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
                                <View className="h-24 w-[90%] mx-auto mt-2">
                                    <Swipeable renderRightActions={(progress, dragX) => actionFromRight(progress, dragX)} onSwipeableOpen={() => handleSelectedId("" + item.id + "")} >
                                        <NegociationCard negociation={item}></NegociationCard>
                                    </Swipeable>
                                </View>
                            )}
                        />
                }
            </View>

            <SlidingUpPanel ref={panelRef}>
                <View className='flex-1 justify-center items-center bg-[#181520] pt-14'>
                    <Text className='text-xl text-white uppercase mb-5'>Proposer un prix</Text>
                    <Text className='text-white'>{selectedId}</Text>
                    <TextInput
                        className="p-2 mb-4 bg-white shadow-sm rounded-xl w-[80%]"
                        value={selectedId}
                        editable={false} // Rendre le champ en lecture seule
                        keyboardType="numeric"
                        onChangeText={setSelectedId}
                    />

                    <TextInput
                        className="p-2 mb-4 rounded-xl w-[80%] bg-white shadow-sm"
                        placeholder="Prix (en Ariary)"
                        placeholderTextColor="gray"
                        keyboardType="numeric"
                        value={nouvPrixUser}
                        onChangeText={setNouvPrixUser}
                    />
                    <TouchableOpacity
                        onPress={handleNouvPropositionPrix}
                        disabled={loadingButton}
                        className=' bg-yellow-500 text-white font-bold justify-center items-center px-3 py-2 rounded-xl w-[80%] h-12'
                    >
                        {loadingButton ? ( // Afficher l'animation de chargement
                            <ActivityIndicator size="small" color="#ffffff" />
                        ) : (
                            <Text className='text-white text-lg'>Envoyer</Text>
                        )}
                    </TouchableOpacity>
                </View>
            </SlidingUpPanel>
        </>
    )
}