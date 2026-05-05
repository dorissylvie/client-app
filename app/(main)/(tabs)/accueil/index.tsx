import React, { useState, useRef, useEffect } from 'react';
import { View, StyleSheet, Text, FlatList, TextInput, TouchableOpacity, Alert, ActivityIndicator,RefreshControl } from 'react-native';
import { useSession } from '@/providers/SessionProviders';
import { GetProprietes } from '@/data/getPropriete';
import { deleteFavoris, addFavoris } from '@/data/getFavoris';
import { Propriete } from '@/types/Propriete';
import ProprieteCard from '@/components/accueil/proprieteCard';
import SlidingUpPanel from 'rn-sliding-up-panel';
import { Favoris } from '@/types/Favoris';
const ip_address = process.env.EXPO_PUBLIC_IP_ADDRESS;

export default function PageFavoris() {
  const [selectedPropriete, setSelectedPropriete] = useState<Propriete | null>(null);
  const [data, setData] = useState<Propriete[]>([]);
  const [dataFavoris, setDataFavoris] = useState<Favoris[]>([]);
  const [loadingData, setLoadingData] = useState<boolean>(true);
  const panelRef = useRef<SlidingUpPanel | null>(null);
  const { id, username, loading } = useSession();
  const [refreshing, setRefreshing] = useState(false);

  const [prixUser, setPrixUser] = useState<string>();
  const [prix, setPrix] = useState<string>();
  const [idProp, setIdProp] = useState<string>();
  const [loadingButton, setLoadingButton] = useState(false);

  const [favoris, setFavoris] = useState<Propriete[]>([]);
  const [loading1, setLoading] = useState(true);

  const getProprietes = async () => {
    try {
      const response = await GetProprietes();
      setData(response);
    } catch (error) {
      console.error('Error fetching tests:', error);
    } finally {
      setLoadingData(false);
    }
  }

  useEffect(() => {
    getProprietes();
  }, []);

  useEffect(() => {
    if (selectedPropriete?.prix) {
      setPrix(selectedPropriete.prix.toString());
    }
    if (selectedPropriete?.id) {
      setIdProp(selectedPropriete.id.toString());
    }
  }, [selectedPropriete, idProp]);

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

  return (
    <>
      <View className='flex-1 bg-primary justify-center items-center'>
        <View className="w-full h-12 px-5">
          {loading ? (
            <Text className='text-slate-500/50'>Chargement...</Text>
          ) : (
            <Text className='text-white text-2xl'>Bienvenue {username ? username : 'Invité'}</Text>
          )}
        </View>
        {
          loadingData ?
            <View className='flex-1 justify-center items-center'>
              <Text className="text-yellow-600">Loading...</Text>
            </View>
            :
            <FlatList
              data={data}
              keyExtractor={({ id }) => id.toString()}
              renderItem={({ item }) => (
                <ProprieteCard
                  onDelete={() => handleDelete(item.id)}
                  onAddToFavoris={() => handleAddToFavoris(item.id)}
                  onPress={() => handleCardPress(item)}
                  propriete={item}
                />
              )}
            />
        }
      </View>

      <SlidingUpPanel ref={panelRef}>
        <View className='flex-1 justify-center items-center bg-[#181520] pt-14'>
          <Text className='text-xl text-white uppercase mb-5'>Proposer un prix</Text>
          <Text className='text-white'>{selectedPropriete?.prix}</Text>
          <TextInput
            className="p-2 mb-4 bg-white shadow-sm rounded-xl w-[80%]"
            value={idProp}
            editable={false}
            keyboardType="numeric"
            onChangeText={setIdProp}
          />
          <TextInput
            className="p-2 mb-4 bg-white shadow-sm rounded-xl w-[80%]"
            value={prix}
            editable={false}
            keyboardType="numeric"
            onChangeText={setPrixUser}
          />

          <TextInput
            className="p-2 mb-4 rounded-xl w-[80%] bg-white shadow-sm"
            placeholder="Prix (en Ariary)"
            placeholderTextColor="gray"
            keyboardType="numeric"
            value={prixUser}
            onChangeText={setPrixUser}
          />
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
      </SlidingUpPanel>
    </>
  );
}
