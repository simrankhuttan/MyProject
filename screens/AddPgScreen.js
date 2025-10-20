import React, { useState } from 'react';
import { View, TextInput, Text, Button, Alert, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { allPgs } from '../data/pgData';

export default function AddPgScreen() {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [rent, setRent] = useState('');
  const [type, setType] = useState('Boys');
  const [contact, setContact] = useState('');

  const handleAdd = () => {
    if (!name || !city || !rent || !contact) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    const newPg = {
      id: Date.now().toString(),
      name,
      city,
      rent: parseInt(rent),
      type,
      contact,
    };

    allPgs.push(newPg);

    Alert.alert('Success', 'PG added!');
    setName(''); setCity(''); setRent(''); setContact(''); setType('Boys');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <Text style={styles.heading}>Add Your PG</Text>

      <View style={styles.inputCard}>
        <Text style={styles.label}>PG Name</Text>
        <TextInput
          placeholder="Enter PG Name"
          style={styles.input}
          value={name}
          onChangeText={setName}
        />
      </View>

      <View style={styles.inputCard}>
        <Text style={styles.label}>City</Text>
        <TextInput
          placeholder="Enter City"
          style={styles.input}
          value={city}
          onChangeText={setCity}
        />
      </View>

      <View style={styles.inputCard}>
        <Text style={styles.label}>Rent (₹)</Text>
        <TextInput
          placeholder="Enter Rent"
          style={styles.input}
          value={rent}
          onChangeText={setRent}
          keyboardType="numeric"
        />
      </View>

      <View style={styles.inputCard}>
        <Text style={styles.label}>Contact Number</Text>
        <TextInput
          placeholder="Enter Contact Number"
          style={styles.input}
          value={contact}
          onChangeText={setContact}
          keyboardType="phone-pad"
        />
      </View>

      <View style={styles.inputCard}>
        <Text style={styles.label}>PG Type</Text>
        <Picker
          selectedValue={type}
          onValueChange={(itemValue) => setType(itemValue)}
          style={styles.picker}
        >
          <Picker.Item label="Boys" value="Boys" />
          <Picker.Item label="Girls" value="Girls" />
        </Picker>
      </View>

      <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
        <Text style={styles.addButtonText}>Add PG</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f7fa', padding: 30 },
  heading: { fontSize: 26, fontWeight: 'bold', color: '#0ba4fdff', textAlign: 'center', marginBottom: 30 },

  inputCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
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

  addButton: {
    backgroundColor: '#4B7BE5',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  addButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});
