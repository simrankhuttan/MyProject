import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { allPgs } from '../data/pgData';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>LIST OF ALL PGs</Text>
      <FlatList
        data={allPgs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card} 
            onPress={() => navigation.navigate('PgDetails', { pg: item })}
          >
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.info}>City: {item.city}</Text>
            <Text style={styles.info}>Rent: ₹{item.rent}</Text>
            <Text style={styles.info}>Type: {item.type}</Text>
            <Text style={styles.info}>Contact: {item.contact}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f0f4f7', 
    padding: 15 
  },
  title: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    textAlign: 'center', 
    marginVertical: 20, 
    color: '#078ff7ff', 
    
  },
  card: { 
    backgroundColor: 'rgba(215, 220, 223, 1)', 
    padding: 20, 
    borderRadius: 15, 
    marginBottom: 15, 
    shadowColor: '#000', 
    shadowOpacity: 0.1, 
    shadowRadius: 10, 
    elevation: 3 
  },
  name: { 
    fontWeight: 'bold', 
    fontSize: 18, 
    marginBottom: 5, 
    color: '#120e0eff' 
  },
  info: { 
    fontSize: 14, 
    color: '#0e0b0bff', 
    marginBottom: 3 
  }
});
