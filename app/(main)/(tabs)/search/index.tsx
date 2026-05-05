import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Button, Alert, TouchableOpacity, FlatList, TextInput, ActivityIndicator } from 'react-native';
import RechercheProprietes from '@/components/search/RecherchePropriete';
import ListeProprietes from '@/components/search/ListePropriete';
import { Propriete } from '../../../../types/Propriete';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import ProprieteCard from '@/components/accueil/proprieteCard';
import { Favoris } from '@/types/Favoris';
import { deleteFavoris, addFavoris } from '@/data/getFavoris';
import { useSession } from '@/providers/SessionProviders';
import SlidingUpPanel from 'rn-sliding-up-panel';
const ip_address = process.env.EXPO_PUBLIC_IP_ADDRESS;

interface SearchCriteria {
  localisation: string;
  budgetMin: string;
  budgetMax: string;
}

const PageRecherche: React.FC = () => {
    const [proprietes, setProprietes] = useState<any[]>([]); // Remplacez `any` par le type approprié
    const [showResults, setShowResults] = useState(false);
    const [sortedProprietes, setSortedProprietes] = useState<any[]>([]); // Pour stocker les propriétés triées
    const [dataFavoris, setDataFavoris] = useState<Favoris[]>([]);
    const { id, username, loading } = useSession();
    const [data, setData] = useState<Propriete[]>([]);
    const [selectedPropriete, setSelectedPropriete] = useState<Propriete | null>(null);
    const panelRef = useRef<SlidingUpPanel | null>(null);
    const [prixUser, setPrixUser] = useState<string>();
    const [prix, setPrix] = useState<string>();
    const [idProp, setIdProp] = useState<string>();
    const [loadingButton, setLoadingButton] = useState(false);

    useEffect(() => {
      setProprietes(data);
    }, []);
  
    useEffect(() => {
      if (selectedPropriete?.prix) {
        setPrix(selectedPropriete.prix.toString());
      }
      if (selectedPropriete?.id) {
        setIdProp(selectedPropriete.id.toString());
      }
    }, [selectedPropriete, idProp]);

    
    
  const handleSearch = async ({ localisation, budgetMin, budgetMax }: SearchCriteria) => {
    if (!localisation || !budgetMin || !budgetMax) {
      Alert.alert('Erreur', 'Tous les champs doivent être remplis');
      return;
    }

    console.log('Critères de recherche:', { localisation, budgetMin, budgetMax });

    try {
      const response = await fetch(
        `http://${ip_address}:3000/recherche?localisation=${localisation}&budgetMin=${budgetMin}&budgetMax=${budgetMax}`
      );
      
      const data = await response.json();
      console.log('Données reçues du serveur:', data);

      if (data.error) {
        // Gérer l'erreur si nécessaire
        console.log(data.error);
        setProprietes([]);
        setSortedProprietes([]);
      } else {
        setProprietes(data);
        setSortedProprietes(data); // Initialement, les propriétés sont non triées
        setShowResults(true); // Afficher les résultats
      }


    } catch (error) {
      console.error('Erreur lors de la recherche de propriétés:', error);
      setProprietes([]);
      setSortedProprietes([]);
    }
  };

  const handleNewSearch = () => {
    setShowResults(false); // Revenir au formulaire de recherche
    setProprietes([]);
    setSortedProprietes([]);
  };

  const sortByPrice = (order: 'asc' | 'desc') => {
    const sorted = [...proprietes].sort((a, b) => {
      return order === 'asc' ? a.prix - b.prix : b.prix - a.prix;
    });
    setSortedProprietes(sorted);
  };

  const handleAddToFavoris = async (proprieteId: number) => {
    try {
        const response = await fetch(`http://${ip_address}:3000/favoris`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                proprieteFavId: proprieteId,
                userFavId: id,
            }),
        });

        if (!response.ok) {
            throw new Error('Failed to add to favoris');
        }
        const addedFavoris = await response.json();
        setDataFavoris(prevFavoris => [...prevFavoris, addedFavoris]);

    } catch (error) {
        console.error('Error adding to favoris:', error);
    }
  };
  
  // SUPPRESSION DE LA FAVORIS
  const handleDelete = async (id: number) => {
    try {
      await deleteFavoris(id);
      setData(data.filter(fav => fav.id !== id));
    } catch (error) {
      console.error('Erreur lors de la suppression du favori:', error);
    }
  }

  const handleCardPress = (propriete: Propriete) => {
    setSelectedPropriete(propriete);
    panelRef.current?.show();
  };

  const handlePropositionPrix = async () => {
    setLoadingButton(true);

    try {
      const response = await fetch(`http://${ip_address}:3000/negociation`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          negociateurId: id,
          proprieteNegId: idProp,
          prixUser
        }),
      });
      const data = await response.json();
      if (response.status === 200) {
        Alert.alert("Votre proposition a bien été envoyée. Restez attentif pour recevoir de nos nouvelles.");
      } else {
        Alert.alert("Une erreur s'est survenu pendant l'envoi de votre proposition . Nous vous invitions à recommencer l'opération ");
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoadingButton(false);
      panelRef.current?.hide();
    }
  }

  return (
    <View className='h-full bg-primary justify-center items-center'>
      {!showResults ? (
        <RechercheProprietes onSearch={handleSearch} />
      ) : (
        <View className='h-full bg-primary justify-center items-center'>
            <View className="flex-row items-center justify-center space-x-2 p-2 mt-2">
                <TouchableOpacity onPress={handleNewSearch}>
                    <MaterialCommunityIcons name="arrow-left" size={35} color="white" style={styles.addButton} />
                </TouchableOpacity>
            </View>
          <Text style={styles.title}>
            Résultats de votre recherche ({proprietes.length})
          </Text>
          <View style={styles.filterButtonsContainer}>
            <TouchableOpacity style={styles.filterButton} onPress={() => sortByPrice('asc')}>
              <Text style={styles.filterButtonText}>Prix croissant</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.filterButton} onPress={() => sortByPrice('desc')}>
              <Text style={styles.filterButtonText}>Prix décroissant</Text>
            </TouchableOpacity>
          </View>
          {sortedProprietes.length > 0 ? (
            <><FlatList
                data={sortedProprietes}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                  <ProprieteCard
                    onDelete={() => handleDelete(item.id)}
                    onAddToFavoris={() => handleAddToFavoris(item.id)}
                    onPress={() => handleCardPress(item)}
                    propriete={item} />
                )} /><SlidingUpPanel ref={panelRef}>
                  <View className='flex-1 justify-center items-center bg-[#181520] pt-14'>
                    <Text className='text-xl text-white uppercase mb-5'>Proposer un prix</Text>
                    <Text className='text-white'>{selectedPropriete?.prix}</Text>
                    <TextInput
                      className="p-2 mb-4 bg-white shadow-sm rounded-xl w-[80%]"
                      value={idProp}
                      editable={false}
                      keyboardType="numeric"
                      onChangeText={setIdProp} />
                    <TextInput
                      className="p-2 mb-4 bg-white shadow-sm rounded-xl w-[80%]"
                      value={prix}
                      editable={false}
                      keyboardType="numeric"
                      onChangeText={setPrixUser} />

                    <TextInput
                      className="p-2 mb-4 rounded-xl w-[80%] bg-white shadow-sm"
                      placeholder="Prix (en Ariary)"
                      placeholderTextColor="gray"
                      keyboardType="numeric"
                      value={prixUser}
                      onChangeText={setPrixUser} />
                    <TouchableOpacity
                      onPress={handlePropositionPrix}
                      disabled={loadingButton}
                      className='bg-yellow-500 text-white font-bold justify-center items-center px-3 py-2 rounded-xl w-[80%] h-12'
                    >
                      {loadingButton ? (
                        <ActivityIndicator size="small" color="#ffffff" />
                      ) : (
                        <Text className='text-white text-lg'>Envoyer</Text>
                      )}
                    </TouchableOpacity>
                  </View>
                </SlidingUpPanel></>
          ) : (
            <Text style={styles.noResults}>Aucun résultat trouvé</Text>
          )}

        </View>
      )}
    </View>

  );
};

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#F5F5F5',
      justifyContent: 'center',
      alignItems: 'center',
    },
    resultsContainer: {
      flex: 1,
      padding: 20,
      backgroundColor: '#FFFFFF',
      borderRadius: 8,
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 2,
      elevation: 2,
      width: '100%',
    },
    title: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 16,
        color: "white",
        textAlign: "center"
      },
    filterButtonsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 20,
    },
    filterButton: {
      backgroundColor: '#D9B23C',
      padding: 10,
      borderRadius: 5,
      flex: 1,
      marginHorizontal: 5,
    },
    filterButtonText: {
      color: '#ffffff',
      textAlign: 'center',
    },
    noResults: {
      fontSize: 16,
      textAlign: 'center',
      color: '#888888',
      marginVertical: 20,
    },
    addButton: {
        marginLeft: 10,
      },
  });

export default PageRecherche;
