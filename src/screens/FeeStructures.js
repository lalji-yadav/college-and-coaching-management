import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

const feeData = [
  {
    className: 'Class 9',
    offline: '₹ 12,000',
    online: '₹ 10,000',
  },
  {
    className: 'Class 10',
    offline: '₹ 14,000',
    online: '₹ 11,500',
  },
  {
    className: 'Class 11',
    offline: '₹ 18,000',
    online: '₹ 15,000',
  },
  {
    className: 'Class 12',
    offline: '₹ 20,000',
    online: '₹ 17,000',
  },
  {
    className: 'NEET Coaching',
    offline: '₹ 25,000',
    online: '₹ 20,000',
  },
  {
    className: 'JEE Coaching',
    offline: '₹ 28,000',
    online: '₹ 22,500',
  },
];

const FeeStructure = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Fee Structure</Text>
      {feeData.map((item, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.className}>{item.className}</Text>
          <View style={styles.row}>
            <Text style={styles.label}>Offline: </Text>
            <Text style={styles.value}>{item.offline}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Online: </Text>
            <Text style={styles.value}>{item.online}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

export default FeeStructure;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4b0f93ff',
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  className: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 5,
  },
  label: {
    fontSize: 16,
    color: '#555',
  },
  value: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4b0f93ff',
  },
});
