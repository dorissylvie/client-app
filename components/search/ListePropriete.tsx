import React from 'react';
import { View, Text, ScrollView, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Propriete } from '../../types/Propriete'; // Assurez-vous d'importer le type Propriete
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

interface ListeProprietesProps {
  properties: Propriete[];
}

const ip_address = process.env.EXPO_PUBLIC_IP_ADDRESS;

const ListeProprietes: React.FC<ListeProprietesProps> = ({ properties }) => {
  return (
    <ScrollView>
          {properties.map((propriete) => (
              <View key={propriete.id} style={styles.card}>
                  <Text style={styles.titre}>{propriete.titre}</Text>
                  <View style={styles.imageContainer}>
                      {propriete.image ? (
                          <Image
                              source={{ uri: `http://${ip_address}:3000${propriete.image}` }}
                              style={styles.image}
                              resizeMode="cover" />
                              
                      ) : (
                          <Text style={styles.noImage}>Aucune image disponible</Text>
                      )}
                            <TouchableOpacity style={styles.favoritesButton}>
                                <Icon name="heart" size={27} color="#ffffff" />
                            </TouchableOpacity>
                  </View>
                  <View style={styles.infoContainer}>
                  <View style={styles.details}>
                    <View style={styles.locationContainer}>
                        <Icon name="map-marker" size={20} color="#1A022D" />
                        <Text style={styles.location}>{propriete.localisation}</Text>
                    </View>
                    <Text style={styles.price}>{propriete.prix} Ar</Text>
                    <Text style={styles.nbPiece}>Nombre de pièces: {propriete.nbPiece}</Text>
                    </View>
                  </View>
                  <TouchableOpacity style={styles.detailsButton}>
                    <Text style={styles.detailsButtonText}>Voir plus de détails</Text>
                  </TouchableOpacity>
                  <View style={styles.buttonContainer}>
                    <TouchableOpacity style={[styles.button, styles.negotiateButton]}>
                        <Icon name="handshake" size={20} color="#ffffff" />
                        <Text style={styles.buttonText}>Négocier</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.button, styles.buyButton]}>
                        <Icon name="cart" size={20} color="#ffffff" />
                        <Text style={styles.buttonText}>Acheter</Text>
                    </TouchableOpacity>
                  </View>
              </View>
          ))}
      </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  details: {
    flex: 1,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  nbPiece: {
    fontSize: 16,
    color: '#555',
    marginBottom: 10,
  },
  detailsButton: {
    marginBottom: 10,
  },
  detailsButtonText: {
    fontSize: 16,
    color: '#1A022D',
    textDecorationLine: 'underline',
    fontWeight: "bold"
  },
  favoritesButton: {
    position: 'absolute',
    top: -20,
    right: 10,
    backgroundColor: '#D9B23C',
    borderRadius: 20,
    padding: 5,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    margin: 10,
    borderRadius: 5,
    width: "auto",
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: "flex-end"
  },
  negotiateButton: {
    backgroundColor: '#D9B23C',
  },
  buyButton: {
    backgroundColor: '#1A022D',
  },
  buttonText: {
    color: '#ffffff',
    marginLeft: 5,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    width: 380
  },
  titre: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
    color: "white",
    textAlign: "center"
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 10,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 10,
  },
  noImage: {
    fontSize: 14,
    color: 'gray',
  },
  infoContainer: {
    marginTop: 10,
  },
  price: {
    position:"absolute",
    left:180,
    top:-5,
    fontSize: 32,
    fontWeight: 'bold',
  },
  location: {
    fontSize: 20,
    fontWeight: 'bold',
    alignItems:'center'
  },
  address: {
    fontSize: 14,
    marginBottom: 5,
  },
  rooms: {
    fontSize: 14,
    marginBottom: 5,
  },
  description: {
    fontSize: 14,
    color: 'gray',
  },
});

export default ListeProprietes;
