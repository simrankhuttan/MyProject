import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { allPgs } from '../data/pgData';

export default function SearchScreen() {
  const [city, setCity] = useState('');
  const [pgType, setPgType] = useState('All');
  const [minRent, setMinRent] = useState('');
  const [maxRent, setMaxRent] = useState('');
  const [results, setResults] = useState(allPgs);

  const handleSearch = () => {
    const filtered = allPgs.filter(pg => {
      const cityMatch = pg.city.toLowerCase().includes(city.toLowerCase());
      const typeMatch = pgType === 'All' || pg.type === pgType;
      const rentMatch = (!minRent || pg.rent >= parseInt(minRent)) &&
                        (!maxRent || pg.rent <= parseInt(maxRent));
      return cityMatch && typeMatch && rentMatch;
    });
    setResults(filtered);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <Text style={styles.heading}>Search PG</Text>

      <View style={styles.inputCard}>
        <Text style={styles.label}>City</Text>
        <TextInput
          placeholder="Enter city"
          style={styles.input}
          value={city}
          onChangeText={setCity}
        />
      </View>

      <View style={styles.inputCard}>
        <Text style={styles.label}>PG Type</Text>
        <Picker
          selectedValue={pgType}
          onValueChange={(value) => setPgType(value)}
          style={styles.picker}
        >
          <Picker.Item label="All" value="All" />
          <Picker.Item label="Boys" value="Boys" />
          <Picker.Item label="Girls" value="Girls" />
        </Picker>
      </View>

      <View style={styles.inputCard}>
        <Text style={styles.label}>Min Rent</Text>
        <TextInput
          placeholder="Enter minimum rent"
          style={styles.input}
          value={minRent}
          onChangeText={setMinRent}
          keyboardType="numeric"
        />
      </View>

      <View style={styles.inputCard}>
        <Text style={styles.label}>Max Rent</Text>
        <TextInput
          placeholder="Enter maximum rent"
          style={styles.input}
          value={maxRent}
          onChangeText={setMaxRent}
          keyboardType="numeric"
        />
      </View>

      <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
        <Text style={styles.searchButtonText}>Search</Text>
      </TouchableOpacity>

      <Text style={styles.resultsHeading}>Results:</Text>

      <FlatList
        data={results}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.info}>City: {item.city}</Text>
            <Text style={styles.info}>Rent: ₹{item.rent}</Text>
            <Text style={styles.info}>Type: {item.type}</Text>
            <Text style={styles.info}>Contact: {item.contact}</Text>
          </View>
        )}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f7fa', padding: 30 },
  heading: { fontSize: 26, fontWeight: 'bold', color: '#0e7af5ff', textAlign: 'center', marginBottom: 20 },

  inputCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  label: { fontWeight: 'bold', marginBottom: 5, color: '#333' },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
  },
  picker: { height: 50, width: '100%' },

  searchButton: {
    backgroundColor: '#09b0edff',
    padding: 10,
    borderRadius: 12,
    alignItems: 'center',
    marginVertical: 10,
  },
  searchButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },

  resultsHeading: { fontSize: 20, fontWeight: 'bold', marginTop: 20, marginBottom: 10, color: '#333' },

  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  name: { fontWeight: 'bold', fontSize: 16, marginBottom: 5, color: '#4B7BE5' },
  info: { fontSize: 14, color: '#555' },
});
