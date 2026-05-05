import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, Image, StyleSheet, TouchableOpacity, Modal } from 'react-native';
const ip_address = process.env.EXPO_PUBLIC_IP_ADDRESS;
import Icon from 'react-native-vector-icons/FontAwesome';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

interface Propriete {
  id: number;
  titre: string;
  description: string;
  prix: number;
  localisation: string;
  adresse: string;
  nbPiece: number;
  image?: string; // Permet image d'être undefined
}

interface ListeProprietesProps {
  shouldRefresh: boolean;
  setShouldRefresh: (value: boolean) => void;
  properties: Propriete[];
}

export default function ListeProprietes({ properties, shouldRefresh, setShouldRefresh }: ListeProprietesProps) {
  const [proprietes, setProprietes] = useState<Propriete[]>([]);

  useEffect(() => {
    setProprietes(properties);
  }, [properties]);

  useEffect(() => {
    if (shouldRefresh) {
      setShouldRefresh(false);  // Réinitialiser le drapeau de rafraîchissement après la mise à jour
    }
  }, [shouldRefresh, setShouldRefresh]);


  return (
    <ScrollView style={styles.container}>
      {proprietes.map((propriete) => (
        <View key={propriete.id} className='h-100 bg-slate-600/10 shadow-slate-400/50 border-purple-400/20 border rounded-xl m-5 p-3 w-[90%]'>
          <Text style={styles.title}>{propriete.titre}</Text>
          <View  className='flex-row justify-between'>
            <View style={styles.imageContainer}>
              {propriete.image ? (
                <>
                  <Image
                    source={{ uri: `http://${ip_address}:3000${propriete.image}` }}
                    style={styles.image}
                    resizeMode="cover"
                  />
                </>
              ) : (
                <Text style={styles.noImage}>Aucune image disponible</Text>
              )}
            </View>

            <View style={styles.infoContainer}>
              <Text style={styles.price}>Prix: {propriete.prix} Ariary</Text>
              <Text style={styles.location}>Localisation: {propriete.localisation}</Text>
              <Text style={styles.address}>Adresse: {propriete.adresse}</Text>
              <Text style={styles.rooms}>Nombre de pièces: {propriete.nbPiece}</Text>
              <Text style={styles.description}>Description:{propriete.description}</Text>
            </View>
          </View>      
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  imageContainer: {
    flex: 1,
  },
  infoContainer: {
    flex: 2,
    marginLeft: 70,
  },
  iconButton: {
    marginHorizontal: 5,
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 5,
    color: '#ffffff',
    textAlign: "center",
    fontStyle: "italic"
  },
  description: {
    fontSize: 14,
    marginVertical: 5,
    color: 'white',
    fontStyle: "italic"
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    marginVertical: 4,
     color: '#ffffff'
  },
  location: {
    fontSize: 16,
    marginVertical: 4,
     color: '#fffdf8'
  },
  address: {
    fontSize: 16,
    marginVertical: 4,
     color: '#ffffff'
  },
  rooms: {
    fontSize: 16,
    marginVertical: 4,
     color: '#ffffff'
  },
  buttonContainer: {
    position: "absolute",
    flexDirection: 'row',
    marginLeft: "85%",
    marginTop: 20
  },
  viewButton: {
    position: 'absolute',
    backgroundColor: '#0d0117ce',
    padding: 7,
    top: "5%",
    left:120,
    borderRadius: 50,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
  fullScreenImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  noImage: {
    color: '#ffffff',
    textAlign: 'center',
    marginTop: 20,
  },
});
