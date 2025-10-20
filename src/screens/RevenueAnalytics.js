import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

const RevenueAnalytics = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Revenue Analytics</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Total Revenue</Text>
        <Text style={styles.cardValue}>₹ 1,25,000</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Revenue This Month</Text>
        <Text style={styles.cardValue}>₹ 25,000</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Revenue This Week</Text>
        <Text style={styles.cardValue}>₹ 6,000</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Revenue Today</Text>
        <Text style={styles.cardValue}>₹ 1,200</Text>
      </View>
    </ScrollView>
  );
};

export default RevenueAnalytics;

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
  cardTitle: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
  },
  cardValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4b0f93ff',
  },
});
