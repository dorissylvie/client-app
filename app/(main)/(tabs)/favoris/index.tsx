import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, ScrollView, TextInput, Button } from 'react-native';
import FavorisCard from '@/components/favoris/favorisCard';
import { GetFavoris, deleteFavoris } from '@/data/getFavoris';
import { Favoris } from '@/types/Favoris';
import { Propriete } from '@/types/Propriete';
import { User } from '@/types/User';
import { useFocusEffect } from 'expo-router';

export default function PageFavoris() {
    const [data, setData] = useState<Favoris[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [titre, setTitre] = useState('');
    const [prix, setPrix] = useState('');
    const [nbPiece, setNbPiece] = useState('');
    const [localisation, setLocalisation] = useState('');
    const [userId, setUserId] = useState<number>(1); // Remplacer par l'ID réel de l'utilisateur
    const [proprieteId, setProprieteId] = useState<number>(1); // Remplacer par l'ID réel de la propriété

    // Fonction de récupération des données
    const fetchData = async () => {
        try {
            const favorisData = await GetFavoris();
            setData(favorisData);
        } catch (error) {
            console.error('Error fetching favoris:', error);
        } finally {
            setLoading(false);
        }
    };

    // Utilisez useEffect pour obtenir les données lors du montage du composant
    useEffect(() => {
        fetchData();
    }, []);

    // Utilisez useFocusEffect pour rafraîchir les données lorsque le composant devient visible
    useFocusEffect(
        React.useCallback(() => {
            fetchData();
        }, [])
    );


    const handleDelete = async (id: number) => {
        try {
            await deleteFavoris(id);
            setData(data.filter(fav => fav.id !== id));
        } catch (error) {
            console.error('Erreur lors de la suppression du favoris:', error);
        }
    }

    return (
        <View className='bg-primary flex-1'>
            {loading ? (
                <View>
                    <Text style={styles.loadingText}>Loading...</Text>
                </View>
            ) : (
                <FlatList
                    data={data}
                    keyExtractor={({ id }) => id.toString()}
                    renderItem={({ item }) => (
                        <View className='w-[85%] mx-auto align-center bg-#1A022D' >
                            <FavorisCard favoris={item} onDelete={handleDelete} />
                        </View>
                    )
                    }
                />
            )}

        </View >
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1A022D',
        padding: 20,
        alignItems: 'center',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        color: 'yellow',
    },
    formContainer: {
        marginBottom: 20,
        width: '100%',
    },
    input: {
        borderColor: '#D9B23C',
        borderWidth: 1,
        padding: 10,
        marginVertical: 5,
        color: '#fff',
    }
});
