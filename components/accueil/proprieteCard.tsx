// CardFavoris.tsx
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import React, { useState,useEffect } from 'react';
import { Card, Title, Paragraph, IconButton } from 'react-native-paper';
import { Propriete } from '@/types/Propriete';
import { Link } from 'expo-router';
const ip_address = process.env.EXPO_PUBLIC_IP_ADDRESS;

const ProprieteCard = ({ propriete, onPress, onDelete, onAddToFavoris }: { propriete: Propriete, onPress: () => void; onDelete: () => void, onAddToFavoris: () => void }) => {
    const [heartColor, setHeartColor] = useState('white');

    const toggleHeartColor = () => {
        setHeartColor((prevColor) => {
            const newColor = (prevColor === 'white' ? '#950000' : 'white');
            if (newColor === '#950000') {
                onAddToFavoris();
            }else{
                onAddToFavoris();
            }
            return newColor;
        });
    };

    return (
        <Card style={styles.card}>
            <Card.Cover source={{ uri: `http://${ip_address}:3000${propriete.image}` }} />
            <IconButton
                icon="heart"
                iconColor={heartColor}
                size={30}
                style={styles.favoriteButton}
                onPress={toggleHeartColor}
            />
            <View style={styles.textContainer}>
                <Title> {propriete.prix}  Ar - {propriete.titre} </Title>
            </View>
            <View className='flex-row w-[90%] mx-auto justify-between items-center'>
                <View style={styles.textContainer}>
                    <Paragraph>{propriete.nbPiece} pièces </Paragraph>
                </View>
                <View className=' flex-row items-center justify-center px-2'>
                    <IconButton icon="map-marker" size={24} />
                    <Paragraph>{propriete.localisation}</Paragraph>
                </View>
            </View>
            <Card.Content className='flex-row justify-between items-center'>
                <Link href={`/details/${propriete.id}`} className='bg-transparent rounded-lg mb-2 justify-center items-center'>
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: -8 }}>
                        <IconButton icon="arrow-right" size={20} iconColor="#D9B23C" />
                        <Text className=' text-[#D9B23C] font-copse text-xl'>Plus de détails</Text>
                    </View>
                </Link>
                <TouchableOpacity onPress={onPress}>
                    <View className='bg-yellow-500 rounded-lg justify-center items-center h-12 px-3 '>
                        <Text className='text-lg '>Proposer un prix</Text>
                    </View>
                </TouchableOpacity>
            </Card.Content>
        </Card>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1A022D',
        padding: 20,
        alignItems: 'center',
    },
    card: {
        width: '100%',
        position: 'relative',
        marginBottom: 20,
    },
    buttonText: {
        color: '#D9B23C',
        fontWeight: 'bold',
    },
    textContainer: {
        textAlign: 'center',
        alignItems: 'flex-start',
        marginLeft: 16,
    },
    favoriteButton: {
        position: 'absolute',
        top: 10,
        right: 10,
        borderRadius: 15,
        backgroundColor: "rgba(255, 255, 255, 0.3)"
    },
});

export default ProprieteCard;
