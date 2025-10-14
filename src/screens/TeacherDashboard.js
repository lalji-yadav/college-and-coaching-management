import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const TeacherDashboard = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>👨‍🏫 Teacher Dashboard</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Manage Classes</Text>
        <Text style={styles.cardSubtitle}>Create or update class schedules</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Upload Assignments</Text>
        <Text style={styles.cardSubtitle}>Share homework with students</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Student Progress</Text>
        <Text style={styles.cardSubtitle}>Track student reports</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('HomeDashboard')}>
        <Text style={styles.buttonText}>Back to Home Dashboard</Text>
      </TouchableOpacity>
    </View>
  );
};

export default TeacherDashboard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef4fb',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 20,
    color: '#222',
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#777',
  },
  button: {
    backgroundColor: '#28a745',
    marginTop: 30,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
