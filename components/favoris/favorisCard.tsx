import React, { useState } from 'react';
import { Favoris } from "@/types/Favoris";
import { View, StyleSheet, Text } from 'react-native';
import { Card, Title, Paragraph, IconButton } from 'react-native-paper';
import { Link } from 'expo-router';
const ip_address = process.env.EXPO_PUBLIC_IP_ADDRESS;

const FavorisCard = ({ favoris, onDelete }: { favoris: Favoris, onDelete: (id: number) => void }) => {
  const { proprieteFav, userFav } = favoris;
  return (
    <Card style={styles.card} >
      <Card.Cover source={{ uri: `http://${ip_address}:3000${proprieteFav.image}` }} />
      <IconButton
        icon="heart"
        iconColor='#950000'
        size={30}
        style={styles.favoriteButton}
        onPress={() => onDelete(favoris.id)}
      />
      <View style={styles.textContainer}>
        <Title>{favoris.proprieteFav.prix} - {favoris.proprieteFav.titre}</Title>
      </View>
      <View className='flex-row w-[90%] mx-auto justify-between items-center'>
        <View style={styles.textContainer}>
          <Paragraph>{favoris.proprieteFav.nbPiece}</Paragraph>
        </View>
        <View className=' flex-row items-center justify-center px-2'>
          <IconButton icon="map-marker" size={24} />
          <Paragraph>{favoris.proprieteFav.localisation}</Paragraph>
        </View>
      </View>
      <Card.Content>
        <Link href='../../details' className='bg-transparent rounded-lg mb-2 justify-center items-center'>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: -8 }}>
            <IconButton icon="arrow-right" size={20} iconColor="#D9B23C" />
            <Text className='text-[#D9B23C] font-copse text-xl'>Plus de détails</Text>
          </View>
        </Link>
      </Card.Content>
      <Card.Content>
        <Link href='../../details' className='bg-[#D9B23C] text-center px-3 py-2 rounded-lg h-12 justify-center items-center border-2 border-[#D9B23C]'>
          <Text className='text-black font-copse text-xl'>Proposer un prix</Text>
        </Link>
      </Card.Content>
    </Card>
  );
};
const styles = StyleSheet.create({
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
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 15,
  },

});

export default FavorisCard;