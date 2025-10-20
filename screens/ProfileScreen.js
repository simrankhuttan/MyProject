import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, TextInput, Button, Alert } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

export default function ProfileScreen() {
  const [rating, setRating] = useState(0); // user rating
  const [feedback, setFeedback] = useState(''); // user feedback

  const submitFeedback = () => {
    if (rating === 0) {
      Alert.alert('Error', 'Please give a rating!');
      return;
    }
    Alert.alert('Thank you!', `You rated ${rating} stars.\nFeedback: ${feedback}`);
    setRating(0);
    setFeedback('');
  };

  return (
    <View style={styles.container}>
      {/* Header with background */}
      <View style={styles.header}>
        <Image 
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/4537/4537097.png' }} 
          style={styles.avatar} 
        />
        <Text style={styles.name}>Simran Khuttan</Text>
        <Text style={styles.userType}>PG User</Text>
      </View>

      {/* Info Section */}
      <View style={styles.infoSection}>
        <View style={styles.infoCard}>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>simrankhuttan68@gmail.com</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.label}>Contact</Text>
          <Text style={styles.value}>+91 9876543210</Text>
        </View>

        {/* Rating Section */}
        <View style={styles.infoCard}>
          <Text style={styles.label}>Rate Us</Text>
          <View style={styles.stars}>
            {[1,2,3,4,5].map((star) => (
              <TouchableOpacity key={star} onPress={() => setRating(star)}>
                <FontAwesome 
                  name={star <= rating ? "star" : "star-o"} 
                  size={30} 
                  color="#FFD700" 
                  style={{ marginHorizontal: 3 }}
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Feedback Section */}
        <View style={styles.infoCard}>
          <Text style={styles.label}>Feedback</Text>
          <TextInput
            placeholder="Write your feedback..."
            style={styles.feedbackInput}
            multiline
            numberOfLines={4}
            value={feedback}
            onChangeText={setFeedback}
          />
          <Button title="Submit Feedback" onPress={submitFeedback} color="#4B7BE5" />
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f7' },
  
  header: {
    backgroundColor: '#4B7BE5',
    paddingVertical: 40,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  avatar: {
    width: 100, 
    height: 100, 
    borderRadius: 50, 
    borderWidth: 3, 
    borderColor: '#fff', 
    marginBottom: 10
  },
  name: { fontSize: 22, fontWeight: 'bold', color: '#fff' },
  userType: { fontSize: 16, color: '#dbe3f0', marginTop: 4 },

  infoSection: { padding: 20 },
  infoCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4
  },
  label: { fontSize: 14, fontWeight: 'bold', color: '#555', marginBottom: 5 },
  value: { fontSize: 16, color: '#333' },

  stars: { flexDirection: 'row', marginVertical: 5 },
  feedbackInput: { 
    borderWidth: 1, 
    borderColor: '#ccc', 
    borderRadius: 8, 
    padding: 10, 
    marginBottom: 10, 
    textAlignVertical: 'top' 
  },
});
