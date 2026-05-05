import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Card, Title, Paragraph, IconButton } from 'react-native-paper';
import { useLocalSearchParams, } from 'expo-router';
import { Propriete } from '@/types/Propriete';
import { GetProprieteById } from '@/data/getPropriete';
const ip_address = process.env.EXPO_PUBLIC_IP_ADDRESS;

export default function PageDetails() {
  const { id } = useLocalSearchParams();

  const [data, setData] = useState<Propriete>();
  const [loading, setLoading] = useState<boolean>(true);

  const getProprietes = async (id: string) => {
    try {
      const response = await GetProprieteById(parseInt(id));
      setData(response);
    } catch (error) {
      console.error('Error fetching tests:', error)
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (typeof id === 'string') {
      getProprietes(id);
    }
  }, []);

  return (
    <View className='bg-primary flex-1'>
      {
        loading ?
          <View className='flex-1 justify-center items-center'>
            <Text className="text-yellow-500">Loading...</Text>
          </View>
          :
          <View>
            <View style={styles.cardContainer}>
              <Card.Cover source={{ uri: `http://${ip_address}:3000${data?.image}` }} />
            </View>
            <View style={styles.textContainer}>
              <Title style={styles.text}>  {data?.titre}  </Title>
            </View>
            <View style={styles.textContainer}>
              <Paragraph style={styles.text}>
                description !: {data?.description}
              </Paragraph>
            </View>
            <View style={styles.infoContainer}>
              <IconButton icon="tag" size={24} iconColor='#D9B23C' />
              <Paragraph style={styles.text}> prix : {data?.prix} </Paragraph>
            </View>
            <View style={styles.infoContainer}>
              <IconButton icon="map-marker" size={24} iconColor='#D9B23C' />
              <Paragraph style={styles.text}> localisation {data?.localisation} </Paragraph>
            </View>
            <View style={styles.infoContainer}>
              <IconButton icon="home" size={24} iconColor='#D9B23C' />
              <Paragraph style={styles.text}> adresse : {data?.adresse}</Paragraph>
            </View>
            <View style={styles.infoContainer}>
              <IconButton icon="view-list" size={24} iconColor='#D9B23C' />
              <Paragraph style={styles.text}> nombre de pièces :{data?.nbPiece} </Paragraph>
            </View>
            <View style={styles.infoContainer}>
              <IconButton icon="calendar" size={24} iconColor='#D9B23C' />
              <Paragraph style={styles.text}>
                date de création {data && new Date(data?.dateCreation).toISOString().split('T')[0]} { }
                à {data && new Date(data?.dateCreation).toISOString().split('T')[1].slice(0, 5)} </Paragraph>
            </View>
            <View style={styles.infoContainer}>
              <IconButton icon="calendar" size={24} iconColor='#D9B23C' />
              <Paragraph style={styles.text}>
                date de modification :{data && new Date(data.dateModification).toISOString().split('T')[0]} à
                {data && new Date(data?.dateModification).toISOString().split('T')[1].slice(0, 5)}</Paragraph>
            </View>
          </View>
      }
    </View>
  );
}

const styles = StyleSheet.create({

  text: {
    color: 'white',
  },
  textContainer: {
    textAlign: 'center',
    alignItems: 'flex-start',
    marginLeft: 16,
    flexDirection: 'row',
    width: '100%',
  },
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginVertical: 4,
  },
  cardContainer: {
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: 'white',
    borderRadius: 15,
  },
});
