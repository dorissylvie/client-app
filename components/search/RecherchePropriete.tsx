import React, { useState } from 'react';
import { Alert, Text, View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

interface RechercheProprietesProps {
  onSearch: (criteria: { localisation: string; budgetMin: string; budgetMax: string }) => void;
}

const RechercheProprietes: React.FC<RechercheProprietesProps> = ({ onSearch }) => {
  const [localisation, setLocalisation] = useState('');
  const [budgetMin, setBudgetMin] = useState('');
  const [budgetMax, setBudgetMax] = useState('');

  const handleSearch = () => {
    if (!localisation || !budgetMin || !budgetMax) {
      Alert.alert("Erreur", "Tous les champs doivent être remplis");
      return;
    }
    onSearch({ localisation, budgetMin, budgetMax });
  };

  return (
    <View className='bg-primary justify-center items-center'>
      <View style={styles.formContainer}>
        <Text style={styles.mainTitle}>Trouvez votre maison idéal!</Text>
        <Text style={styles.subtitle}>
          À l'aide de ce formulaire, vous pouvez trouver des maisons à votre goût et selon vos critères.
        </Text>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Votre localisation"
            placeholderTextColor="gray"
            value={localisation}
            onChangeText={setLocalisation}
          />
          <Icon name="map-marker" size={20} color="#ffffff" style={styles.icon} />
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Votre budget minimal"
            placeholderTextColor="gray"
            keyboardType="numeric"
            value={budgetMin}
            onChangeText={setBudgetMin}
          />
          <Icon name="currency-usd" size={20} color="#ffffff" style={styles.icon} />
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Votre budget maximal"
            placeholderTextColor="gray"
            keyboardType="numeric"
            value={budgetMax}
            onChangeText={setBudgetMax}
          />
          <Icon name="currency-usd" size={20} color="#ffffff" style={styles.icon} />
        </View>

        <TouchableOpacity style={styles.button} onPress={handleSearch}>
          <Text style={styles.buttonText}>Rechercher</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  input: {
    width: 300,
    height: 50,
    paddingHorizontal: 10,
    color: "white"
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 7,
    marginBottom: 10,
  },
  icon: {
    paddingHorizontal: 10,
  },
  button: {
    backgroundColor: '#D9B23C',
    borderRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    marginLeft: 10,
    fontSize: 18,
    fontWeight: 'bold',
  },
  mainTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#ffffff',
    marginTop: 10,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 18,
    textAlign: 'center',
    color: '#a7a7a7',
    marginBottom: 15,
  },
  formContainer: {
    backgroundColor: "rgb(71 85 105 / 0.3)",
    padding: 20,
    borderRadius: 10,
    shadowColor: '#c6933a',
    // shadowOffset: { width: 0, height: 1 },
    // shadowOpacity: 0.25,
    // shadowRadius: 1,
    // elevation: 10,
    width: "80%"
  },
});

export default RechercheProprietes;
