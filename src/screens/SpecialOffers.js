import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

const offers = [
  {
    title: 'Class 9 - Early Bird Offer',
    description: 'Get 20% off on full-year offline coaching admission before 31st October.',
    color: '#4CAF50',
  },
  {
    title: 'Class 10 - Combo Discount',
    description: 'Join both Maths & Science batches and get ₹3000 off total fees.',
    color: '#2196F3',
  },
  {
    title: 'Class 11 - Foundation Course Offer',
    description: 'Enroll for NEET or JEE Foundation course and get 15% scholarship.',
    color: '#FF9800',
  },
  {
    title: 'Class 12 - Crash Course Special',
    description: 'Flat ₹2000 off on 3-months crash course for Board + NEET/JEE.',
    color: '#9C27B0',
  },
  {
    title: 'NEET - Rank Booster Offer',
    description: 'Get free access to NEET Test Series worth ₹1500 with yearly plan.',
    color: '#E91E63',
  },
  {
    title: 'JEE - Champion Batch Offer',
    description: 'Avail 25% discount on JEE Advanced Offline Batch before 15th November.',
    color: '#03A9F4',
  },
];

const SpecialOffers = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>🎁 Special Offers</Text>

      {offers.map((offer, index) => (
        <View key={index} style={[styles.card, { backgroundColor: offer.color }]}>
          <Text style={styles.title}>{offer.title}</Text>
          <Text style={styles.description}>{offer.description}</Text>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F8',
    padding: 15,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
  },
  card: {
    borderRadius: 12,
    padding: 15,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  description: {
    fontSize: 14,
    color: '#fff',
  },
});

export default SpecialOffers;
